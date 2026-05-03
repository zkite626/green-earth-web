import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tips from './components/Tips';
import Game from './components/Game';
import Vision from './components/Vision';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Navbar />
      
      <main>
        <Hero />
        <Tips />
        <Game />
        <Vision />
      </main>
      
      <Footer />
    </div>
  );
}

export default App;
