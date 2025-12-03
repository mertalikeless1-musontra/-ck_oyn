
import React, { useState } from 'react';
import { Screen, Character } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import HomeScreen from './components/HomeScreen';
import CharacterCreator from './components/CharacterCreator';
import GameScreen from './components/GameScreen';
import DrawingGateScreen from './components/DrawingGateScreen';
import DrawingScreen from './components/DrawingScreen';
import MemoryGameScreen from './components/MemoryGameScreen';
import AnimatedBackground from './components/AnimatedBackground';
import StartScreen from './components/StartScreen';

const DEFAULT_CHARACTERS: Character[] = [
  { id: 'default_a', prompt: 'A cute bunny with long ears', imageUrl: 'https://api.dicebear.com/8.x/micah/svg?seed=bunny' },
  { id: 'default_b', prompt: 'A happy, smiling cat', imageUrl: 'https://api.dicebear.com/8.x/micah/svg?seed=cat' },
  { id: 'default_c', prompt: 'A friendly, playful dog', imageUrl: 'https://api.dicebear.com/8.x/micah/svg?seed=dog' },
];

const App: React.FC = () => {
  const [screen, setScreen] = useState<Screen>(Screen.Start);
  const [characters, setCharacters] = useLocalStorage<Character[]>('characters', DEFAULT_CHARACTERS);
  
  const handleStart = () => {
    setScreen(Screen.Home);
  };

  const handleUnlockDrawing = () => {
    setScreen(Screen.Drawing);
  };

  const addCharacter = (character: Character) => {
    setCharacters([...characters, character]);
  };

  const renderScreen = () => {
    const screenProps = {
      setScreen,
    };

    switch (screen) {
      case Screen.Start:
        return <StartScreen onStart={handleStart} />;
      case Screen.Game:
        return <GameScreen 
                  characters={characters} 
                  {...screenProps} 
                />;
      case Screen.Create:
        return <CharacterCreator 
                  addCharacter={addCharacter} 
                  {...screenProps} 
                />;
      case Screen.DrawingGate:
        return <DrawingGateScreen
                  characters={characters}
                  {...screenProps}
                  onUnlock={handleUnlockDrawing}
                />;
      case Screen.MemoryGame:
        return <MemoryGameScreen
                  characters={characters}
                  {...screenProps}
                />;
      case Screen.Drawing:
        return <DrawingScreen {...screenProps} />;
      case Screen.Home:
      default:
        return <HomeScreen {...screenProps} />;
    }
  };

  return (
    <div className="min-h-screen text-gray-800 flex flex-col items-center justify-center pt-8 pb-12 px-4 font-fredoka relative app-background">
      <AnimatedBackground />
      <div className="w-full max-w-lg mx-auto z-10 flex items-center justify-center" style={{minHeight: '80vh'}}>
        {renderScreen()}
      </div>
    </div>
  );
};

export default App;