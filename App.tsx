
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col font-sans text-spark-dark overflow-x-hidden">
      <div className="absolute top-0 left-0 w-full h-full z-0 overflow-hidden">
         <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-spark-pink rounded-full opacity-30 blur-3xl"></div>
         <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-spark-blue rounded-full opacity-30 blur-3xl"></div>
      </div>
      <div className="relative z-10 flex flex-col flex-grow">
        <Header />
        <main className="flex-grow">
          <Hero />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
