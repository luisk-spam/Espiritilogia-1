
import React, { useState } from 'react';

interface WelcomeScreenProps {
  onStart: (name: string) => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onStart(name.trim());
    }
  };

  return (
    <div className="text-center flex flex-col items-center">
      <h2 className="text-2xl font-bold mb-4 text-text-primary">¡Bienvenido al Quiz!</h2>
      <p className="text-lg mb-6 text-text-secondary">
        Por favor, ingresa tu nombre para comenzar y poder registrar tus resultados.
      </p>
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Escribe tu nombre aquí"
          className="w-full px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 text-text-primary focus:outline-none focus:ring-2 focus:ring-primary transition-all"
          aria-label="Your Name"
        />
        <button
          type="submit"
          disabled={!name.trim()}
          className="mt-6 w-full bg-primary text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-500 disabled:bg-gray-500 disabled:cursor-not-allowed transition-colors duration-300 transform hover:scale-105"
        >
          Comenzar Quiz
        </button>
      </form>
    </div>
  );
};

export default WelcomeScreen;
