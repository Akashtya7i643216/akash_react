import React from 'react';
import './App.css';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import ContactForm from './components/ContactForm/ContactForm';

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <div className="container">
          <div className="content-grid">
            <HeroSection />
            <ContactForm />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
