import React, { useState } from 'react';
import BirthdayCard from './components/BirthdayCard';
import './App.css';

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="app">
      <div className="card-wrapper">
        <BirthdayCard isOpen={isOpen} onToggle={() => setIsOpen(o => !o)} />
        <p className="click-hint">
          {isOpen ? 'click card to close' : 'click card to open'}
        </p>
      </div>
    </div>
  );
}

export default App;
