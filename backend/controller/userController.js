import User from "../models/userSchema.js";
import {catchAsyncErrors} from '../middlewares/catchAsyncError.js';
import ErrorHandler from "../middlewares/errorMiddleware.js";
import {generateToken} from "../utils/jwtToken.js";
import cloudinary from "cloudinary"

export const patientRegister = catchAsyncErrors(async(req, res, next) =>{
    const {
        firstName, 
        lastName,
        email, 
        phone, 
        password, 
        gender, 
        dob, 
        Adhar, 
        role,
    } = req.body;
    if(
        !firstName ||
        !lastName ||
        !email ||
        !phone ||
        !password ||
        !gender || 
        !dob ||
        !Adhar || 
        !role 
    ) {
        return next(new ErrorHandler("Please Fill Full Form", 400));
    }
   let user = await User.findOne({email});
   if(user){
    return next(new ErrorHandler("User Already Registered!", 400));
   }
   user = await User.create({
    firstName, 
    lastName,
    email, 
    phone, 
    password, 
    gender, 
    dob, 
    Adhar, 
    role,
  });
  generateToken(user, "User Registered!", 200, res);
});


export const login = catchAsyncErrors(async(req, res, next) => {
  const {email, password, confirmPassword, role} = req.body;
  if(!email || !password || !confirmPassword || !role) {
    return next(new ErrorHandler("Please Provide Full Details", 400));
  }
  if(password !== confirmPassword){
    return next(new ErrorHandler("Your confirmation password doesn't match the original!", 400));
  }
  const existingUser = await User.findOne({email}).select("+password");
  if(!existingUser){
    return next(new ErrorHandler("Invalid Password or Email!", 400));
  }
  const isPasswordMatched = await existingUser.comparePassword(password);
  if(!isPasswordMatched) {
    return next(new ErrorHandler("Invalid Password or Email!", 400));
  }
  if(role !== existingUser.role){
    return next(new ErrorHandler("User With This Role is Not Found!", 400));
  }
  generateToken(existingUser, "User Logged in successfully!", 200, res);
});

export const addNewAdmin = catchAsyncErrors(async (req,res,next)=>{
  const { firstName, lastName, email, phone, password, gender, dob, Adhar, } = 
  req.body;
if(
  !firstName ||
  !lastName ||
  !email ||
  !phone ||
  !password ||
  !gender || 
  !dob ||
  !Adhar
) {
  return next(new ErrorHandler("Please Fill Full Form", 400));
  }
  const isRegistered = await User.findOne({email});
  if (isRegistered){
    return next(new ErrorHandler(`${isRegistered.role} with This Email Already Exists!`));
  }
  const admin = await User.create({
    firstName,
    lastName, 
    email, 
    phone, 
    password, 
    gender, 
    dob, 
    Adhar, 
    role: "Admin",
  });
  res.status(200).json({
    success: true,
    message: "New Admin Registered",
  });
});


export const getAllDoctors = catchAsyncErrors(async(req,res,next)=>{
  const doctors = await User.find({role: "Doctor"});
  res.status(200).json({
    success: true,
    doctors,
  });
});

export const getUserDetails = catchAsyncErrors(async(req,res,next)=>{
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
});

export const logoutAdmin = catchAsyncErrors(async (req, res, next) =>{
  res.status(200)
  .cookie("adminToken","",{
    httpOnly: true,
    expires: new Date(Date.now()),
  })
  .json({
    success: true,
    message: "Admin Logged Out Successfully!",
  });
});

export const logoutPatient = catchAsyncErrors(async (req, res, next) =>{
  res.status(200)
  .cookie("patientToken", "",{
    httpOnly: true,
    expires: new Date(Date.now()),
  })
  .json({
    success: true,
    message: "Patient Logged Out Successfully!",
  });
});

export const addNewDoctor = catchAsyncErrors(async(req, res, next) =>{
  if(!req.files || Object.keys(req.files).length === 0){
    return next(new ErrorHandler("Doctor Avatar Required!", 400));
  }
  const { docAvatar } = req.files;
  const allowedFormates = ["image/png", "image/jpeg", "img/webp"];
  if(!allowedFormates.includes(docAvatar.mimetype)) {
    return next(new ErrorHandler("File Not Supported!", 400));
  }
  const {
    firstName, 
    lastName,
    email, 
    phone, 
    password, 
    gender, 
    dob, 
    Adhar, 
    doctorDepartment
  } = req.body;
  if (
    !firstName ||
    !lastName ||
    !email ||
    !phone ||
    !password || 
    !gender  ||
    !dob || 
    !Adhar || 
    !doctorDepartment
  ) {
    return next (new ErrorHandler("Please Provide Full Details!", 400));
  }
  const isRegistered = await User.findOne({email});
  if(isRegistered){
    return next (new ErrorHandler(
      `${isRegistered.role} already registered with email`,
       400
      )
    );
  }
  const cloudinaryResponse = await cloudinary.uploader.upload(
    docAvatar.tempFilePath
  );
  if(!cloudinaryResponse || cloudinaryResponse.error){
    console.error("Cloudinary Error:", cloudinaryResponse.error || "Unknown Cloudinary Error"
    );
  }
  const doctor = await User.create({
    firstName, 
    lastName,
    email, 
    phone, 
    password, 
    gender, 
    dob, 
    Adhar, 
    doctorDepartment,
    role: "Doctor",
    docAvatar: {
      public_id: cloudinaryResponse.public_id,
      url: cloudinaryResponse.secure_url,
    },
  });
  res.status(200).json({
    success: true,
    message: "New Doctor Registered!",
    doctor
  })
});