import React from 'react';
import './Card.css';

const Card = ({ title, description, buttonText, icon, bgColor }) => {
  return (
    <div className="card" style={{ backgroundColor: bgColor }}>
      <img src={icon} alt={title} className="card-icon" />

      <h2 className="card-title">{title}</h2>

      <p className="card-description">{description}</p>

      <button className="card-button">{buttonText}</button>
    </div>
  );
};

export default Card;
