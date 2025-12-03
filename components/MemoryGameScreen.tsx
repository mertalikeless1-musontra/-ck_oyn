
import React, { useState, useEffect, useCallback } from 'react';
import { Screen, Character } from '../types';
import Button from './Button';
import Confetti from './Confetti';

// Helper to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

interface MemoryGameScreenProps {
  characters: Character[];
  setScreen: (screen: Screen) => void;
}

type GameCard = {
  character: Character;
  uniqueId: number; // To differentiate between two same characters
};

const MemoryGameScreen: React.FC<MemoryGameScreenProps> = ({ 
  characters, 
  setScreen, 
}) => {
  const [cards, setCards] = useState<GameCard[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [matchedCharacterIds, setMatchedCharacterIds] = useState<string[]>([]);
  const [isWon, setIsWon] = useState(false);
  const [isChecking, setIsChecking] = useState(false);

  const setupGame = useCallback(() => {
    // FIX: Explicitly type `characterPool` to resolve a downstream type inference issue.
    // This ensures that `character` in the `.map()` function is correctly typed as `Character`.
    const characterPool: Character[] = characters.length >= 2 ? shuffleArray(characters) : [];
    
    // Use at least 2 pairs, up to 6 pairs for a 12-card game.
    const numPairs = Math.max(2, Math.min(characterPool.length, 6));
    const gameChars = characterPool.slice(0, numPairs);

    const gameCards: GameCard[] = shuffleArray(
      [...gameChars, ...gameChars].map((character, index) => ({
        character,
        uniqueId: index,
      }))
    );
    
    setCards(gameCards);
    setFlippedIndices([]);
    setMatchedCharacterIds([]);
    setIsWon(false);
    setIsChecking(false);
  }, [characters]);

  useEffect(() => {
    setupGame();
  }, [setupGame]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      setIsChecking(true);
      const [firstIndex, secondIndex] = flippedIndices;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (firstCard.character.id === secondCard.character.id) {
        setMatchedCharacterIds(prev => [...prev, firstCard.character.id]);
        setFlippedIndices([]);
        setIsChecking(false);
      } else {
        setTimeout(() => {
          setFlippedIndices([]);
          setIsChecking(false);
        }, 1200);
      }
    }
  }, [flippedIndices, cards, setMatchedCharacterIds]);

  useEffect(() => {
    if (cards.length > 0 && matchedCharacterIds.length === cards.length / 2) {
      setTimeout(() => setIsWon(true), 500);
    }
  }, [matchedCharacterIds, cards]);


  const handleCardClick = (index: number) => {
    if (isChecking || flippedIndices.length >= 2 || flippedIndices.includes(index) || matchedCharacterIds.includes(cards[index].character.id)) {
      return;
    }
    setFlippedIndices(prev => [...prev, index]);
  };

  const handleReturnHome = () => {
    setScreen(Screen.Home);
  };
  
  const handlePlayAgain = () => {
    setupGame();
  };

  if (characters.length < 2) {
    return (
      <div className="text-center p-8 bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 font-sans">
        <h2 className="text-3xl font-bold text-red-500 mb-4 font-fredoka">Yeterli Karakter Yok!</h2>
        <p className="mb-6 text-slate-700 text-lg">Hafıza oyunu oynamak için en az 2 karaktere ihtiyacın var.</p>
        <Button onClick={() => setScreen(Screen.Create)}>Karakter Oluştur</Button>
        <Button variant="secondary" onClick={handleReturnHome} className="mt-4">Ana Menüye Dön</Button>
      </div>
    );
  }

  const gridCols = cards.length <= 8 ? 'grid-cols-4' : 'grid-cols-4';
  const gridRows = cards.length <= 4 ? 'grid-rows-1' : cards.length <= 8 ? 'grid-rows-2' : 'grid-rows-3';
  
  return (
    <div className="relative p-4 sm:p-6 bg-indigo-100/70 rounded-[2rem] shadow-2xl border border-white/50 w-full flex flex-col gap-4">
      {isWon && <Confetti />}
      <h2 className="text-5xl font-bold text-center text-indigo-700 font-fredoka">Hafıza Oyunu</h2>

      <div className={`memory-card-grid ${gridCols} ${gridRows}`}>
        {cards.map((card, index) => {
          const isFlipped = flippedIndices.includes(index) || matchedCharacterIds.includes(card.character.id);
          return (
            <div key={card.uniqueId} className="memory-card-container" onClick={() => handleCardClick(index)}>
              <div className={`memory-card ${isFlipped ? 'is-flipped' : ''}`}>
                <div className="memory-card-face memory-card-front">?</div>
                <div className="memory-card-face memory-card-back">
                  <img src={card.character.imageUrl} alt={card.character.prompt} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      {isWon && (
        <div className="absolute inset-0 bg-black/50 flex flex-col justify-center items-center z-20 rounded-[2rem] backdrop-blur-sm">
          <div className="p-8 bg-white rounded-3xl shadow-xl text-center flex flex-col gap-4 animate-bounce">
            <h3 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500 font-fredoka">Kazandın!</h3>
            <Button onClick={handlePlayAgain} variant="primary">Tekrar Oyna</Button>
            <Button onClick={handleReturnHome} variant="secondary">Ana Menü</Button>
          </div>
        </div>
      )}

      {!isWon && <Button variant="secondary" onClick={handleReturnHome} className="mt-auto">Ana Menü</Button>}
    </div>
  );
};

export default MemoryGameScreen;