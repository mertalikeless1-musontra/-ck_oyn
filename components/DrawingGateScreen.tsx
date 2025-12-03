
import React, { useState, useEffect, useCallback } from 'react';
import { Screen, Character, GameRound, Combination, Question, MappedCharacter } from '../types';
import Button from './Button';
import Confetti from './Confetti';

// Helper to shuffle an array
const shuffleArray = <T,>(array: T[]): T[] => {
  return [...array].sort(() => Math.random() - 0.5);
};

const generateGameRound = (allCharacters: Character[]): GameRound | null => {
  if (allCharacters.length < 3) return null;

  const selectedChars = shuffleArray(allCharacters).slice(0, 3);
  const numbers = shuffleArray([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3);
  const symbols: ('X' | 'Y' | 'Z')[] = ['X', 'Y', 'Z'];

  const mappedCharacters: MappedCharacter[] = selectedChars.map((char, i) => ({
    character: char,
    symbol: symbols[i],
    value: numbers[i],
  }));
  
  const [mc1, mc2, mc3] = mappedCharacters;

  // Generate all 6 permutations to intelligently select 3 for a solvable puzzle
  const allPermutations = [
    [mc1, mc2, mc3], [mc1, mc3, mc2],
    [mc2, mc1, mc3], [mc2, mc3, mc1],
    [mc3, mc1, mc2], [mc3, mc2, mc1],
  ];

  // Create a hint: ensure two combinations end with the same character
  const hintChar = mc3; // Choose a character to be the hint
  const hintPair = allPermutations.filter(p => p[2] === hintChar);
  const others = allPermutations.filter(p => !hintPair.includes(p));
  
  const roundPermutations = shuffleArray([
    hintPair[0],
    hintPair[1],
    shuffleArray(others)[0]
  ]);

  const combinations: Combination[] = roundPermutations.map((perm, index) => ({
    id: `combo_${index}`,
    characters: perm.map(mc => mc.character),
    code: perm.map(mc => mc.value).join(''),
  }));

  const codes = combinations.map(c => c.code);
  const shuffledCodes = shuffleArray(codes);

  // Generate question
  const questionType = Math.random() > 0.5 ? 'character_value' : 'combination_code';
  let question: Question;

  if (questionType === 'character_value') {
    const targetMappedChar = shuffleArray(mappedCharacters)[0];
    const correctAnswer = targetMappedChar.value.toString();
    const otherOptions = numbers.filter(n => n !== targetMappedChar.value).map(String);
    const options = shuffleArray([correctAnswer, ...otherOptions]);
    question = {
      type: 'character_value',
      text: `Bu karakterin sayısı kaçtır?`,
      options,
      correctAnswer,
      targetCharacter: targetMappedChar.character,
    };
  } else { // combination_code
    const targetCombination = shuffleArray(combinations)[0];
    const correctAnswer = targetCombination.code;
    const options = shuffleArray(codes);
    question = {
      type: 'combination_code',
      text: 'Bu kombinasyonun şifresi nedir?',
      options,
      correctAnswer,
      targetCombination: targetCombination,
    };
  }

  return { mappedCharacters, combinations, shuffledCodes, question };
};


interface DrawingGateScreenProps {
  characters: Character[];
  setScreen: (screen: Screen) => void;
  onUnlock: () => void;
}

const DrawingGateScreen: React.FC<DrawingGateScreenProps> = ({ characters, setScreen, onUnlock }) => {
  const [gameRound, setGameRound] = useState<GameRound | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  const startNewRound = useCallback(() => {
    const newRound = generateGameRound(characters);
    setGameRound(newRound);
    setFeedback(null);
    setIsAnswered(false);
  }, [characters]);

  useEffect(() => {
    startNewRound();
  }, [startNewRound]);

  const handleAnswer = (answer: string) => {
    if (isAnswered) return;
    setIsAnswered(true);
    if (answer === gameRound?.question.correctAnswer) {
      setFeedback('correct');
       setTimeout(() => {
        onUnlock();
      }, 2000); 
    } else {
      setFeedback('incorrect');
       setTimeout(() => {
        startNewRound();
      }, 2000);
    }
  };

  const handleReturnHome = () => {
    setScreen(Screen.Home);
  };

  if (characters.length < 3) {
      return (
          <div className="text-center p-8 bg-white/60 backdrop-blur-md rounded-3xl shadow-2xl border border-white/30 font-sans">
              <h2 className="text-3xl font-bold text-red-500 mb-4 font-fredoka">Yeterli Karakter Yok!</h2>
              <p className="mb-6 text-slate-700 text-lg">Oynamak için en az 3 karaktere ihtiyacın var. Lütfen daha fazla karakter oluştur.</p>
              <Button onClick={() => setScreen(Screen.Create)}>Karakter Oluştur</Button>
              <Button variant="secondary" onClick={handleReturnHome} className="mt-4">Ana Menüye Dön</Button>
          </div>
      )
  }

  if (!gameRound) {
    return (
        <div className="flex justify-center items-center flex-col h-64">
            <div className="animate-spin rounded-full h-20 w-20 border-t-4 border-b-4 border-rose-500"></div>
            <p className="mt-4 text-2xl text-slate-100 font-fredoka">Bulmaca Yükleniyor...</p>
        </div>
    );
  }

  const { combinations, shuffledCodes, question } = gameRound;

  return (
    <div className="relative p-4 sm:p-6 bg-fuchsia-100/70 rounded-[2rem] shadow-2xl border border-white/50 w-full flex flex-col gap-3">
      {feedback === 'correct' && <Confetti />}
      <h2 className="text-4xl text-center font-bold text-purple-700 font-fredoka">Çizim Sayfasını Açmak İçin Şifreyi Çöz!</h2>
      
      <div className="grid grid-cols-2 gap-3 md:gap-4 items-start py-2">
        <div className="flex flex-col items-center gap-3">
          <h3 className="text-2xl font-bold text-purple-600 font-fredoka">Kombinasyonlar</h3>
          <div className="flex flex-col gap-3 w-full">
            {combinations.map(combo => (
              <div key={combo.id} className="flex justify-center gap-2 p-2 bg-white rounded-2xl shadow-lg">
                {combo.characters.map(char => (
                  <img key={char.id} src={char.imageUrl} alt={char.prompt} className="w-10 h-10 md:w-14 md:h-14 rounded-lg object-cover" />
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-center gap-3">
          <h3 className="text-2xl font-bold text-purple-600 font-fredoka">Şifreler</h3>
          <div className="flex flex-col gap-3 w-full">
            {shuffledCodes.map((code, index) => (
              <div key={index} className="flex items-center justify-center w-full h-[56px] md:h-[72px] bg-white rounded-2xl shadow-lg text-3xl md:text-4xl font-fredoka font-bold text-gray-800">
                {code}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-2 border-t-2 border-purple-200/50 pt-3">
        <div className="text-center mb-3 min-h-[120px] flex flex-col justify-center items-center">
            {question.type === 'character_value' && question.targetCharacter && (
                <div className="flex flex-col items-center">
                    <p className="text-xl font-semibold mb-2 text-slate-800 font-fredoka">{question.text}</p>
                    <img src={question.targetCharacter.imageUrl} alt={question.targetCharacter.prompt} className="w-20 h-20 rounded-2xl object-cover shadow-lg ring-4 ring-yellow-400 ring-offset-2 ring-offset-fuchsia-100/70" />
                </div>
            )}
            {question.type === 'combination_code' && question.targetCombination && (
                <div className="flex flex-col items-center">
                     <p className="text-xl font-semibold mb-2 text-slate-800 font-fredoka">{question.text}</p>
                     <div className="flex gap-2 p-2 bg-white rounded-2xl shadow-lg ring-4 ring-yellow-400 ring-offset-2 ring-offset-fuchsia-100/70">
                        {question.targetCombination.characters.map(char => (
                            <img key={char.id} src={char.imageUrl} alt={char.prompt} className="w-14 h-14 rounded-lg object-cover" />
                        ))}
                    </div>
                </div>
            )}
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          {question.options.map((option, index) => {
            const isCorrect = option === question.correctAnswer;
            let buttonClass = '';
            if(isAnswered) {
                if (isCorrect) {
                    buttonClass = 'bg-emerald-500 border-emerald-700 hover:bg-emerald-500 animate-pulse';
                } else {
                    buttonClass = 'bg-red-500 border-red-700 hover:bg-red-500 opacity-60';
                }
            } else {
                buttonClass = "hover:scale-105"
            }
            return (
                <Button key={index} onClick={() => handleAnswer(option)} disabled={isAnswered} className={buttonClass}>
                    {option}
                </Button>
            );
          })}
        </div>
      </div>

       {feedback && (
         <div className={`mt-3 p-3 text-center text-3xl font-bold text-white rounded-2xl transition-all duration-300 transform ${feedback === 'correct' ? 'bg-gradient-to-r from-green-400 to-cyan-500 scale-110' : 'bg-gradient-to-r from-red-500 to-orange-500'}`}>
            {feedback === 'correct' ? 'Doğru! Çizim Sayfası Açılıyor... 🎨' : 'Tekrar Dene! 🤔'}
         </div>
       )}

      <Button variant="secondary" onClick={handleReturnHome} className="mt-4">Ana Menü</Button>

    </div>
  );
};

export default DrawingGateScreen;