
import React from 'react';

interface CardProps {
  title: string;
  description: string;
  children: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, description, children }) => {
  return (
    <div className="bg-gray-800/50 border border-gray-700 rounded-lg shadow-xl p-6 sm:p-8">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-white sm:text-3xl">{title}</h2>
        <p className="mt-2 text-base text-gray-400 max-w-2xl mx-auto">{description}</p>
      </div>
      {children}
    </div>
  );
};

export default Card;
