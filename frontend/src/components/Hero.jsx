import React from 'react';

const Hero = ({title, imageUrl}) => {
  return (
    <div className='hero container'>
      <div className='banner'>
        <h1>{title}</h1>
        <p>
          Our hospital offers state-of-the-art medical facilities with advanced diagnostic and treatment technologies.
          We provide continuous medical education and research opportunities to foster innovation and learning.
          Our highly skilled professionals are trained in the latest medical practices to ensure top-quality care.
          We are committed to compassionate service, ensuring every patient is treated with dignity and respect.
          With a focus on excellence, our team works around the clock to deliver safe and effective healthcare.
        </p>
      </div>
      <div className="banner">
        {/* <img src="hospital.png" alt="Hospital Image" className="hospital-hero-image" /> */}
        <img src={imageUrl || "/hospital.png"} alt="Hero Image" className="hospital-hero-image" />
      </div>
    </div>
  );
};

export default Hero;


