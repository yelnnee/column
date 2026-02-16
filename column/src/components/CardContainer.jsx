import React from 'react';
import Card from './Card';
import './CardContainer.css';

import sedanIcon from '../assets/images/icon-sedans.svg';
import suvIcon from '../assets/images/icon-suvs.svg';
import luxuryIcon from '../assets/images/icon-luxury.svg';

const CardContainer = () => {
  const cards = [
    {
      title: 'SEDANS',
      description:
        'Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.',
      buttonText: 'Learn More',
      icon: sedanIcon,
      bgColor: 'hsl(31, 77%, 52%)',
    },
    {
      title: 'SUVS',
      description:
        'Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.',
      buttonText: 'Learn More',
      icon: suvIcon,
      bgColor: 'hsl(184, 100%, 22%)',
    },
    {
      title: 'LUXURY',
      description:
        'Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.',
      buttonText: 'Learn More',
      icon: luxuryIcon,
      bgColor: 'hsl(179, 100%, 13%)',
    },
  ];

  return (
    <div className="card-container">
      {cards.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          description={card.description}
          buttonText={card.buttonText}
          icon={card.icon}
          bgColor={card.bgColor}
        />
      ))}
    </div>
  );
};

export default CardContainer;
