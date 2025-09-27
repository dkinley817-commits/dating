
import React from 'react';
import { AppleIcon, GooglePlayIcon, HeartIcon, XMarkIcon, StarIcon } from './icons/Icons';

const PhoneMockup: React.FC = () => {
    return (
        <div className="relative mx-auto border-gray-800 bg-gray-800 border-[10px] rounded-[2.5rem] h-[550px] w-[270px] shadow-2xl">
            <div className="w-[120px] h-[15px] bg-gray-800 top-0 rounded-b-[1rem] left-1/2 -translate-x-1/2 absolute"></div>
            <div className="h-[28px] w-[3px] bg-gray-800 absolute -left-[10px] top-[60px] rounded-l-lg"></div>
            <div className="h-[40px] w-[3px] bg-gray-800 absolute -left-[10px] top-[110px] rounded-l-lg"></div>
            <div className="h-[40px] w-[3px] bg-gray-800 absolute -left-[10px] top-[160px] rounded-l-lg"></div>
            <div className="h-[55px] w-[3px] bg-gray-800 absolute -right-[10px] top-[120px] rounded-r-lg"></div>
            <div className="rounded-[2rem] overflow-hidden w-full h-full bg-white">
                {/* App Screen Content */}
                <div className="flex flex-col h-full bg-gray-50">
                    <div className="px-4 py-2 border-b flex justify-between items-center">
                        <div className="w-4 h-4"></div>
                        <div className="flex items-center space-x-1 text-spark-accent">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5"><path fillRule="evenodd" d="M9.315 7.584C12.195 3.883 16.695 1.5 21.75 1.5a.75.75 0 01.75.75c0 5.056-2.383 9.555-6.084 12.436A6.75 6.75 0 019.75 22.5a.75.75 0 01-.75-.75v-7.19c0-.861.394-1.663 1.02-2.217.625-.553 1.52-1.658 1.52-2.217 0-.56-.895-1.664-1.52-2.217A2.75 2.75 0 009 7.81V7.584z" clipRule="evenodd" /><path d="M11.624 21.612a.75.75 0 01-1.248-.612V13.5a.75.75 0 01.75-.75h2.19c.414 0 .75.336.75.75v5.373a3 3 0 01-1.012 2.257c-.932.867-2.062 1.5-2.88 1.872a.75.75 0 01-.588-1.416 4.331 4.331 0 002.05-1.562 1.5 1.5 0 00.466-1.129v-4.625a2.25 2.25 0 00-2.25-2.25h-1.44a.75.75 0 01-.75-.75V8.25a.75.75 0 01.75-.75h.19c.414 0 .75.336.75.75v1.19c0 .861-.394 1.663-1.02 2.217-.625.553-1.52 1.658-1.52 2.217 0 .56.895 1.664 1.52 2.217.626.554 1.02 1.356 1.02 2.217v2.242a.75.75 0 01-1.012.723 21.02 21.02 0 01-5.692-4.013.75.75 0 011.214-.882c1.028.79 2.188 1.426 3.434 1.833a.75.75 0 01.44 1.405 19.452 19.452 0 00-3.046-1.517.75.75 0 01-.84-1.154 21.02 21.02 0 014.013-5.692.75.75 0 011.2.906 19.45 19.45 0 00-1.517 3.046.75.75 0 01-1.154.84 21.02 21.02 0 01-5.692-4.013.75.75 0 011.214-.882c1.028.79 2.188 1.426 3.434 1.833a.75.75 0 01.44 1.405 19.452 19.452 0 00-3.046-1.517.75.75 0 01-.84-1.154A21.02 21.02 0 018.25 3.102a.75.75 0 01.906 1.2 19.45 19.45 0 003.046-1.517.75.75 0 01.84.114 21.02 21.02 0 014.013 5.692.75.75 0 01-.882 1.214c-.79-1.028-1.426-2.188-1.833-3.434a.75.75 0 011.405-.44 19.452 19.452 0 001.517 3.046.75.75 0 01-1.154.84 21.02 21.02 0 01-4.013-5.692.75.75 0 01.906-1.2 19.45 19.45 0 003.046 1.517.75.75 0 01.84.114c.94 1.252 1.707 2.615 2.27 4.048a.75.75 0 01-1.342.67 17.95 17.95 0 00-2.072-3.702.75.75 0 01.802-1.28c1.378.86 2.59 2.016 3.56 3.407a.75.75 0 01-1.26.837 17.94 17.94 0 00-3.235-3.08.75.75 0 01-.652-1.325c1.478-.72 2.87-1.63 4.13-2.675a.75.75 0 01.95.114 17.94 17.94 0 012.676 4.13.75.75 0 01-1.325.652 17.94 17.94 0 00-3.08-3.235.75.75 0 01.837-1.26c1.391.97 2.547 2.182 3.407 3.56a.75.75 0 01-1.28.802 17.95 17.95 0 00-3.702-2.072.75.75 0 01.67-1.342c1.433.563 2.796 1.33 4.048 2.27a.75.75 0 01-.114.95c-1.045 1.26-1.955 2.652-2.675 4.13a.75.75 0 01-1.325-.652 17.94 17.94 0 00-3.235-3.08.75.75 0 01.837-1.26c1.391.97 2.547 2.182 3.407 3.56a.75.75 0 01-1.28.802 17.95 17.95 0 00-3.702-2.072.75.75 0 01.67-1.342 18.056 18.056 0 014.048 2.27.75.75 0 01-1.23.868 16.5 16.5 0 00-7.394-4.008.75.75 0 01-.272-1.484 17.988 17.988 0 016.907 4.185.75.75 0 01-1.02.118l-.002-.001a16.48 16.48 0 00-3.83-2.14.75.75 0 01-.48-1.385 18 18 0 013.92 2.37.75.75 0 01-1.12.994 16.501 16.501 0 00-7.29-3.218.75.75 0 01-.52-1.424 17.986 17.986 0 017.1 3.39.75.75 0 01-.97 1.148 16.495 16.495 0 00-4.008-2.003.75.75 0 01-.272-1.484 17.988 17.988 0 016.907 4.185.75.75 0 01-1.02.118l-.002-.001a16.48 16.48 0 00-3.83-2.14.75.75 0 01-.48-1.385 18 18 0 013.92 2.37.75.75 0 01-1.12.994 16.501 16.501 0 00-7.29-3.218.75.75 0 01-.52-1.424 18 18 0 017.101 3.39.75.75 0 01-1.06.945 16.5 16.5 0 00-6.8-2.673.75.75 0 01-.64-1.38 18.006 18.006 0 016.94 2.82.75.75 0 01-1.01.118 16.48 16.48 0 00-3.83-2.14.75.75 0 01-.48-1.385 18 18 0 013.92 2.37.75.75 0 01-1.12.994z" /></svg>
                            <span className="font-bold text-lg">spark</span>
                        </div>
                        <div className="w-4 h-4"></div>
                    </div>
                    <div className="flex-grow p-2">
                        <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg">
                            <img src="https://picsum.photos/id/1027/400/600" alt="Profile" className="w-full h-full object-cover" />
                            <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-black/80 to-transparent"></div>
                            <div className="absolute bottom-0 left-0 p-3 text-white">
                                <h3 className="font-bold text-xl">Chloe, 29</h3>
                                <p className="text-sm">Yoga instructor & dog lover.</p>
                            </div>
                        </div>
                    </div>
                    <div className="px-3 py-3 flex justify-around items-center">
                        <button className="w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-yellow-500 hover:bg-yellow-50 transition-all"><StarIcon className="w-5 h-5"/></button>
                        <button className="w-12 h-12 rounded-full bg-white shadow-lg flex items-center justify-center text-red-500 hover:bg-red-50 transition-all"><XMarkIcon className="w-7 h-7"/></button>
                        <button className="w-14 h-14 rounded-full bg-white shadow-xl flex items-center justify-center text-pink-500 hover:bg-pink-50 transition-all"><HeartIcon className="w-8 h-8"/></button>
                    </div>
                </div>
            </div>
        </div>
    );
};


const Hero: React.FC = () => {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="text-center lg:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-spark-dark leading-tight mb-4">
            Find Your <span className="text-spark-accent">Spark.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-lg mx-auto lg:mx-0">
            A new chapter of your love story is waiting to be written. Connect with people who get you, and start something real.
          </p>
          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4">
            <a href="#" className="flex items-center justify-center bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-all shadow-md">
              <AppleIcon className="w-6 h-6 mr-3" />
              <div>
                <p className="text-xs">Download on the</p>
                <p className="text-lg font-semibold -mt-1">App Store</p>
              </div>
            </a>
            <a href="#" className="flex items-center justify-center bg-gray-900 text-white py-3 px-6 rounded-lg hover:bg-gray-700 transition-all shadow-md">
              <GooglePlayIcon className="w-6 h-6 mr-3" />
              <div>
                <p className="text-xs">GET IT ON</p>
                <p className="text-lg font-semibold -mt-1">Google Play</p>
              </div>
            </a>
          </div>
        </div>
        <div className="flex justify-center items-center">
             <div className="relative">
                <div className="absolute -inset-12 bg-gradient-to-br from-spark-pink to-spark-blue rounded-full blur-3xl opacity-60"></div>
                <div className="relative transform hover:scale-105 transition-transform duration-500">
                   <PhoneMockup />
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
