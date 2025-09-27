
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white py-8 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto text-center text-gray-500">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="#" className="hover:text-spark-accent transition-colors">About</a>
          <a href="#" className="hover:text-spark-accent transition-colors">Contact</a>
          <a href="#" className="hover:text-spark-accent transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-spark-accent transition-colors">Terms of Service</a>
        </div>
        <p>&copy; {new Date().getFullYear()} Spark Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
