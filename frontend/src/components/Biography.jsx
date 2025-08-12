import React from 'react';

const Biography = ({imageUrl}) => {
  return (
    <div className='container biography'>
      <div className="banner">
        <img src={imageUrl} alt="AboutImg" />
      </div>
      <div className="banner">
        <p>Biography</p>
        <h3>Who We are</h3>
        <p>
         We are a dedicated team focused on transforming healthcare through innovative digital solutions. 
         Our Hospital Management System is designed to streamline and simplify the complex operations 
         of modern medical facilities. From patient registration and helpdesk services to appointment scheduling, 
         radiology, and laboratory pathology, we cover every essential aspect of hospital administration. 
        </p>
        <p>Our system ensures smooth OPD and IPD management, accurate billing and invoicing, and 
          efficient handling of electronic medical records.
          </p>
        <p>
           We also support consultant coordination and medical claim processing, helping hospitals deliver better, faster, and more organized care.
        </p>
        <p>
          Our goal is to empower healthcare providers with tools that enhance efficiency, accuracy, and patient satisfaction.
        </p>
      </div>
    </div>
  );
};

export default Biography;
