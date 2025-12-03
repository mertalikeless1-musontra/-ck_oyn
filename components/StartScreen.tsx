
import React from 'react';
import Button from './Button';

interface StartScreenProps {
  onStart: () => void;
}

const StartScreen: React.FC<StartScreenProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30">
      <h1 className="text-5xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-rose-500 mb-4 font-black font-fredoka">
        Karakter Şifre Oyunu
      </h1>
      <p className="text-xl text-slate-700 mb-10 font-sans font-bold">
        Oynamaya hazır mısın?
      </p>
      <div className="w-full max-w-xs">
        <Button 
          variant="special" 
          onClick={onStart}
          className="animate-bounce"
          style={{ animationIterationCount: 'infinite', animationDuration: '2s' }}
        >
          Başla! 🎉
        </Button>
      </div>
    </div>
  );
};

export default StartScreen;
