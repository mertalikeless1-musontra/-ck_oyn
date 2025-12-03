
import React from 'react';
import { Screen } from '../types';
import Button from './Button';

interface HomeScreenProps {
  setScreen: (screen: Screen) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ setScreen }) => {
  const handleSetScreen = (screen: Screen) => {
    setScreen(screen);
  };
  
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30">
      <h1 className="text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-rose-500 mb-4 font-black font-fredoka">
        Karakter Şifre Oyunu
      </h1>
      <p className="text-xl text-slate-700 mb-10 font-sans font-bold">
        Kendi karakterlerini yarat ve şifreyi çöz!
      </p>
      <div className="space-y-6 w-full max-w-xs">
        <Button 
          variant="special" 
          onClick={() => handleSetScreen(Screen.Game)}
          className="animate-bounce"
          style={{ animationIterationCount: 'infinite', animationDuration: '2s' }}
        >
          Oyna! 🚀
        </Button>
        <Button variant="primary" onClick={() => handleSetScreen(Screen.Create)}>
          Yeni Karakter Yarat 🎨
        </Button>
        <Button 
          variant="primary" 
          onClick={() => handleSetScreen(Screen.MemoryGame)}
          className="bg-green-500 border-b-4 border-green-700 hover:bg-green-400 active:translate-y-1 active:border-b-2 focus:ring-green-300"
        >
          Hafıza Oyunu 🧠
        </Button>
        <Button 
          variant="primary" 
          onClick={() => handleSetScreen(Screen.DrawingGate)}
          className="bg-purple-500 border-b-4 border-purple-700 hover:bg-purple-400 active:translate-y-1 active:border-b-2 focus:ring-purple-300"
        >
          Resim Çiz 🖍️
        </Button>
      </div>
    </div>
  );
};

export default HomeScreen;