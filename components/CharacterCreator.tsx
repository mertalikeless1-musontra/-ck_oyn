
import React, { useState } from 'react';
import { Screen, Character } from '../types';
import Button from './Button';
import { generateCharacterImage } from '../services/geminiService';

interface CharacterCreatorProps {
  addCharacter: (character: Character) => void;
  setScreen: (screen: Screen) => void;
}

const CharacterCreator: React.FC<CharacterCreatorProps> = ({ addCharacter, setScreen }) => {
  const [prompt, setPrompt] = useState('');
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Lütfen karakterin için bir şeyler yaz.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setImageUrl(null);
    try {
      const generatedUrl = await generateCharacterImage(prompt);
      setImageUrl(generatedUrl);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Bilinmeyen bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSave = () => {
    if (imageUrl && prompt) {
      const newCharacter: Character = {
        id: `char_${Date.now()}`,
        prompt,
        imageUrl,
      };
      addCharacter(newCharacter);
      setScreen(Screen.Home);
    }
  };
  
  const handleReturnHome = () => {
    setScreen(Screen.Home);
  };

  return (
    <div className="p-8 bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 w-full flex flex-col gap-6">
      <h2 className="text-4xl font-bold text-center text-purple-600 font-fredoka">Yeni Karakter Yarat</h2>
      
      <div className="flex flex-col gap-2">
        <label htmlFor="prompt-input" className="font-semibold text-slate-700 font-sans text-lg">Karakterini Anlat</label>
        <textarea
          id="prompt-input"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="ör: 'pembe kulaklı sevimli bir tavşan'"
          className="w-full p-3 border-2 border-purple-200 bg-white/80 rounded-lg focus:ring-4 focus:ring-purple-400 focus:border-transparent transition font-sans text-base"
          rows={3}
        />
      </div>

      <Button onClick={handleGenerate} disabled={isLoading}>
        {isLoading ? 'Oluşturuluyor...' : 'Karakteri Oluştur'}
      </Button>

      {error && <p className="text-red-600 bg-red-100 p-3 rounded-lg text-center font-sans font-semibold">{error}</p>}

      {isLoading && (
        <div className="flex justify-center items-center flex-col gap-4 p-4">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-rose-500"></div>
            <p className="text-slate-600 font-sans font-semibold">Karakterin sihirle yaratılıyor...</p>
        </div>
      )}

      {imageUrl && (
        <div className="flex flex-col items-center gap-4">
          <img src={imageUrl} alt="Generated character" className="w-48 h-48 rounded-2xl object-cover shadow-lg border-4 border-white" />
          <Button onClick={handleSave} variant="special">Kaydet ve Ana Menüye Dön</Button>
        </div>
      )}

      <Button variant="secondary" onClick={handleReturnHome}>Ana Menüye Dön</Button>
    </div>
  );
};

export default CharacterCreator;