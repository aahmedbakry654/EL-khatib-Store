import React from 'react';
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaWhatsapp, FaMapMarkerAlt } from "react-icons/fa";
import './SocialLinksTable.css';

const SocialLinksTable = () => {
  return (
    <div className="social-table">
      <a href="https://www.facebook.com/share/1HbHFnjCfL/" target="_blank" rel="noopener noreferrer">
        <FaFacebookF />
      </a>

      <a href="https://www.instagram.com/eslam.elkhatib" target="_blank" rel="noopener noreferrer">
        <FaInstagram />
      </a>

      <a href="https://t.me/+201280633415" target="_blank" rel="noopener noreferrer">
        <FaTelegramPlane />
      </a>

      <a href="https://wa.me/201280633415" target="_blank" rel="noopener noreferrer">
        <FaWhatsapp />
      </a>

      <a href="https://maps.app.goo.gl/yyPGEg69yUmcrhBJ6" target="_blank" rel="noopener noreferrer">
        <FaMapMarkerAlt />
      </a>
    </div>
  );
};

export default SocialLinksTable;