import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <div className="hero">
      <video
        className="hero-video"
        src="/videos/WhatsApp Video 2026-03-25 at 8.59.42 PM.mp4"
        autoPlay
        loop
        muted
        playsInline
        preload="auto" // دي مهمة عشان يبدأ يحمل الفيديو قبل العرض
      >
        Your browser does not support the video tag.
      </video>

      <div className="hero-content">
        <h1 className="decorated-text">EL khatib Store</h1>
        <p className="subscript">Welcome to EL khatib Store Page.</p> 
      </div>
    </div>
  );
};

export default Hero;