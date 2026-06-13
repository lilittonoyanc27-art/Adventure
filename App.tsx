/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Trophy, 
  Sparkles, 
  Heart, 
  RotateCcw, 
  Volume2, 
  VolumeX,
  BookOpen, 
  HelpCircle, 
  Coins, 
  ArrowRight, 
  Shield, 
  Skull, 
  Gift, 
  MapPin, 
  Flame, 
  CheckCircle2, 
  XCircle, 
  ChevronRight, 
  Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Player, GameState, BoardTile, Question, AvatarType } from './types';
import { QUESTIONS } from './questions';

// Web Audio API synthesizer for fully client-side clean gaming audio triggers
const playSynthSound = (type: 'roll' | 'success' | 'fail' | 'win' | 'start' | 'move', soundEnabled: boolean) => {
  if (!soundEnabled) return;
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    
    if (type === 'roll') {
      // Fast pitch clicks simulating tumbling dice
      for (let i = 0; i < 8; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300 + Math.random() * 300, ctx.currentTime + i * 0.07);
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.07);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + i * 0.07 + 0.05);
        osc.start(ctx.currentTime + i * 0.07);
        osc.stop(ctx.currentTime + i * 0.07 + 0.06);
      }
    } else if (type === 'move') {
      // Pleasant small step bubble sound
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15);
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
      osc.start();
      osc.stop(ctx.currentTime + 0.16);
    } else if (type === 'success') {
      // Uplifting Spanish fiesta vibe major arpeggio
      const notes = [261.63, 329.63, 392.00, 523.25, 659.25]; // C4 -> E4 -> G4 -> C5 -> E5
      notes.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.08 + 0.25);
        osc.start(ctx.currentTime + idx * 0.08);
        osc.stop(ctx.currentTime + idx * 0.08 + 0.3);
      });
    } else if (type === 'fail') {
      // Disappointing sad down-slides
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(180, ctx.currentTime);
      osc.frequency.linearRampToValueAtTime(90, ctx.currentTime + 0.35);
      gain.gain.setValueAtTime(0.15, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.35);
      osc.start();
      osc.stop(ctx.currentTime + 0.4);
    } else if (type === 'start') {
      // Majestic entry chords
      const chords = [220.00, 277.18, 329.63, 440.00]; // A Major chords
      chords.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc.start();
        osc.stop(ctx.currentTime + 0.65);
      });
    } else if (type === 'win') {
      // Majestic triumphant cascade
      const song = [523.25, 587.33, 659.25, 698.46, 783.99, 880.00, 987.77, 1046.50];
      song.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
        gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.1);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.1 + 0.4);
        osc.start(ctx.currentTime + idx * 0.1);
        osc.stop(ctx.currentTime + idx * 0.1 + 0.5);
      });
    }
  } catch (e) {
    console.warn("AudioContext block bypass: ", e);
  }
};

// Isometric Adventure Path - 21 Tiles (0-20)
const BOARD_TILES: BoardTile[] = [
  { id: 0, type: 'start', label: 'Սկիզբ', description: 'Մադրիդյան ամրոց', x: 8, y: 78, z: 8 },
  { id: 1, type: 'normal', label: '1', description: 'Կաստիլական ճանապարհ', x: 20, y: 80, z: 12 },
  { id: 2, type: 'gold', label: 'Ոսկի', description: 'Արևային հովտի ոսկե սնդուկ', x: 31, y: 76, z: 12 },
  { id: 3, type: 'gold', label: 'Ոսկի', description: 'Սեգովիայի ոսկե սնդուկ', x: 42, y: 72, z: 20, questionId: 1 },
  { id: 4, type: 'gold', label: 'Ոսկի', description: 'Լեռնային թաքնված գանձ', x: 55, y: 68, z: 14 },
  { id: 5, type: 'gold', label: 'Ոսկի', description: 'Գուադալախարա կամրջի ոսկին', x: 67, y: 64, z: 15 },
  { id: 6, type: 'gold', label: 'Ոսկի', description: 'Տոլեդոյի թագավորական գանձ', x: 78, y: 58, z: 22, questionId: 2 },
  { id: 7, type: 'gold', label: 'Ոսկի', description: 'Դոն Կիխոտի ոսկե հողմաղացները', x: 74, y: 46, z: 16 },
  { id: 8, type: 'gold', label: 'Ոսկի', description: 'Անդալուզյան ձիթենիների գանձ', x: 63, y: 44, z: 18 },
  { id: 9, type: 'gold', label: 'Ոսկի', description: 'Սևիլիայի տաճարի գանձարան', x: 50, y: 42, z: 24, questionId: 3 },
  { id: 10, type: 'normal', label: '10', description: 'Նարնջի այգի', x: 38, y: 45, z: 20 },
  { id: 11, type: 'gold', label: 'Ոսկի', description: 'Կորդոբայի ոսկե կամարներ', x: 26, y: 48, z: 20 },
  { id: 12, type: 'gold', label: 'Ոսկի', description: 'Գրանադայի Ալհամբրայի ոսկին', x: 14, y: 46, z: 26, questionId: 4 },
  { id: 13, type: 'gold', label: 'Ոսկի', description: 'Միջերկրական ափի գանձ', x: 16, y: 32, z: 22 },
  { id: 14, type: 'gold', label: 'Ոսկի', description: 'Վալենսիական ոսկե կայծ', x: 25, y: 22, z: 24 },
  { id: 15, type: 'gold', label: 'Ոսկի', description: 'Կատալոնյան ոսկե ափ', x: 38, y: 18, z: 30, questionId: 5 },
  { id: 16, type: 'gold', label: 'Ոսկի', description: 'Գաուդիի ոսկե խճանկարներ', x: 51, y: 16, z: 26 },
  { id: 17, type: 'gold', label: 'Ոսկի', description: 'Պիրենեյան բարձունքի գանձ', x: 64, y: 16, z: 26 },
  { id: 18, type: 'gold', label: 'Ոսկի', description: 'Սան Սեբաստիանի գերագույն գանձ', x: 76, y: 18, z: 32, questionId: 6 },
  { id: 19, type: 'normal', label: '19', description: 'Գալիսիական լույս', x: 86, y: 25, z: 28 },
  { id: 20, type: 'palace', label: 'Պալատ', description: 'Սանտյագո Դե Կոմպոստելա Ոսկե Պալատ', x: 92, y: 10, z: 36 }
];

const AVATAR_SPECS = {
  explorer: {
    emoji: '🤠',
    nameArm: 'Հետախույզ Լեո',
    title: 'Արկածախնդիր',
    color: 'bg-amber-500 border-amber-300',
    buff: 'Սկսում է +100 ոսկով',
  },
  knight: {
    emoji: '🛡️',
    nameArm: 'Դոն Կիխոտ',
    title: 'Բարետարտ Ասպետ',
    color: 'bg-blue-500 border-blue-300',
    buff: 'Լրացուցիչ +1 կյանք (սկսում է 4 կյանքով)',
  },
  princess: {
    emoji: '💃',
    nameArm: 'Սենյորիտա Կարմեն',
    title: 'Ֆլամենկո Պարուհի',
    color: 'bg-rose-500 border-rose-300',
    buff: 'Ճիշտ պատասխանի դեպքում +25% ավել ոսկի',
  }
};

export default function App() {
  // Sound states
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // Player state
  const [player, setPlayer] = useState<Player>({
    name: '',
    avatar: 'explorer',
    gold: 0,
    score: 0,
    position: 0,
    energy: 100,
    lives: 3
  });

  // Game flow states
  const [gameState, setGameState] = useState<GameState>('setup');
  const [diceValue, setDiceValue] = useState<number>(1);
  const [isDiceRolling, setIsDiceRolling] = useState<boolean>(false);
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answerResult, setAnswerResult] = useState<{ isCorrect: boolean; showExplanation: boolean } | null>(null);
  const [gameLog, setGameLog] = useState<string[]>(['Բարի գալուստ Իսպանական 3D Արկածներ։']);
  const [rulesOpen, setRulesOpen] = useState<boolean>(false);
  const [usedQuestions, setUsedQuestions] = useState<number[]>([]);

  // Init greeting sounds
  useEffect(() => {
    if (gameState === 'setup') {
      // Lazy greeting sound triggered once player clicks to interaction
    }
  }, [gameState]);

  // Log append helper
  const addLog = (msg: string) => {
    setGameLog(prev => [msg, ...prev.slice(0, 15)]);
  };

  // Setup game handler
  const handleStartGame = (nameInput: string, avatarChoice: AvatarType) => {
    const defaultName = nameInput.trim() || AVATAR_SPECS[avatarChoice].nameArm;
    
    // Set buff benefits
    let startingGold = 0;
    let startingLives = 3;
    
    if (avatarChoice === 'explorer') {
      startingGold = 100;
    } else if (avatarChoice === 'knight') {
      startingLives = 4;
    }

    setPlayer({
      name: defaultName,
      avatar: avatarChoice,
      gold: startingGold,
      score: 0,
      position: 0,
      energy: 100,
      lives: startingLives
    });

    setGameState('playing');
    playSynthSound('start', soundEnabled);
    addLog(`🎮 ${defaultName} սկսեց ճանապարհը:`);
  };

  // Roll Dice and Move Player
  const handleRollDice = () => {
    if (isDiceRolling || gameState !== 'playing') return;

    setIsDiceRolling(true);
    playSynthSound('roll', soundEnabled);
    addLog("🎲 Զառը գլորվում է...");

    // Quick rolling visual intervals
    let rollsCount = 0;
    const interval = setInterval(() => {
      setDiceValue(Math.floor(Math.random() * 6) + 1);
      rollsCount++;
      if (rollsCount > 10) {
        clearInterval(interval);
        
        // Final Roll value
        const finalRoll = Math.floor(Math.random() * 6) + 1;
        setDiceValue(finalRoll);
        setIsDiceRolling(false);
        
        // Compute new position
        setTimeout(() => {
          movePlayer(finalRoll);
        }, 300);
      }
    }, 80);
  };

  // Move function
  const movePlayer = (steps: number) => {
    setPlayer(prev => {
      const nextPosition = Math.min(prev.position + steps, BOARD_TILES.length - 1);
      const landedTile = BOARD_TILES[nextPosition];
      
      const updatedLog = `🎲 Գլորեցիք ${steps}: Շարժվում եք դեպի «${landedTile.description}» (Վայր ${nextPosition})`;
      addLog(updatedLog);
      playSynthSound('move', soundEnabled);

      // Handle Tile Triggers after smooth animation delay
      setTimeout(() => {
        handleTileLanding(nextPosition, landedTile);
      }, 600);

      return {
        ...prev,
        position: nextPosition
      };
    });
  };

  // Handle Landing on specific tiles
  const handleTileLanding = (posIndex: number, tile: BoardTile) => {
    if (tile.type === 'palace') {
      // Reached ending!
      playSynthSound('win', soundEnabled);
      setGameState('victory');
      addLog("🏆 ՇՐՋԱՆԱԿԻ ՀԱՂԹԱՆԱԿ: Դուք հասաք Ոսկե Պալատ:");
    } else if (tile.type === 'gold') {
      // Find a grammar question
      // Prefer unused questions to keep it educational!
      let unsolved = QUESTIONS.filter(q => !usedQuestions.includes(q.id));
      if (unsolved.length === 0) {
        // Reset pool if all used
        unsolved = QUESTIONS;
        setUsedQuestions([]);
      }
      
      const randomQ = unsolved[Math.floor(Math.random() * unsolved.length)];
      setCurrentQuestion(randomQ);
      setSelectedAnswer(null);
      setAnswerResult(null);
      setGameState('question');
      addLog(`✨ Ոսկու սնդուկ: Լուծեք մարտահրավերը ոսկին ստանալու համար!`);
    } else {
      // Landed on normal scenic route
      // Let's reward small journey exploration points
      setPlayer(prev => {
        const bonusGold = Math.floor(Math.random() * 15) + 5;
        const bonusScore = 10;
        addLog(`🗺️ Ճամփորդության պարգև: Գտաք ${bonusGold} ոսկյա մետաղադրամ!`);
        return {
          ...prev,
          gold: prev.gold + bonusGold,
          score: prev.score + bonusScore
        };
      });
    }
  };

  // Handle Question Answer Choice
  const handleSelectAnswer = (option: string) => {
    if (!currentQuestion || selectedAnswer) return;
    
    setSelectedAnswer(option);
    const isCorrect = option.toLowerCase() === currentQuestion.correct.toLowerCase();
    
    setAnswerResult({
      isCorrect,
      showExplanation: true
    });

    if (isCorrect) {
      playSynthSound('success', soundEnabled);
      
      // Calculate Gold Award with player buffs
      let goldAward = currentQuestion.difficulty === 'easy' ? 100 : currentQuestion.difficulty === 'medium' ? 150 : 200;
      if (player.avatar === 'princess') {
        goldAward = Math.floor(goldAward * 1.25); // +25% Gold
      }

      let xpAward = 25;

      setPlayer(prev => ({
        ...prev,
        gold: prev.gold + goldAward,
        score: prev.score + xpAward
      }));
      
      addLog(`✅ Ճիշտ է: Ստացաք +${goldAward} Ոսկի և +${xpAward} XP!`);
      setUsedQuestions(prev => [...prev, currentQuestion.id]);
    } else {
      playSynthSound('fail', soundEnabled);
      
      // Deduct Life / Energy
      setPlayer(prev => {
        const nextLives = prev.lives - 1;
        const nextEnergy = Math.max(prev.energy - 30, 0);
        
        if (nextLives <= 0) {
          setTimeout(() => {
            setGameState('gameover');
            playSynthSound('fail', soundEnabled);
            addLog(`💀 Խաղն ավարտվեց: Ձեր կյանքերը սպառվեցին:`);
          }, 2500);
        }

        return {
          ...prev,
          lives: nextLives,
          energy: nextEnergy
        };
      });

      addLog(`❌ Սխալ պատասխան: Կորցրեցիք 1 կյանք: Կարդացեք բացատրությունը:`);
    }
  };

  // Complete Question View & return to Board
  const handleNextTurn = () => {
    setGameState('playing');
    setCurrentQuestion(null);
    setSelectedAnswer(null);
    setAnswerResult(null);
  };

  // Restart entire gamestate
  const handleRestart = () => {
    setPlayer({
      name: '',
      avatar: 'explorer',
      gold: 0,
      score: 0,
      position: 0,
      energy: 100,
      lives: 3
    });
    setUsedQuestions([]);
    setDiceValue(1);
    setGameLog(['🔄 Խաղը վերագործարկվեց:']);
    setGameState('setup');
  };

  return (
    <div className="min-h-screen vibrant-bg text-slate-100 font-sans flex flex-col overflow-x-hidden relative">
      
      {/* 3D background grid overlay effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-full bg-black/10" />
      </div>

      {/* HEADER BAR */}
      <header className="bg-white/95 backdrop-blur-md border-b-4 border-amber-400 py-3.5 px-4 md:px-8 z-10 flex flex-wrap items-center justify-between gap-4 sticky top-0 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-rose-500 to-red-650 p-0.5 shadow-md flex items-center justify-center">
            <span className="text-xl">🇪🇸</span>
          </div>
          <div>
            <h1 className="text-lg md:text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
              <span>Ser o Estar: 3D-Ճանապարհորդություն</span>
            </h1>
            <p className="text-xs text-slate-600 font-bold">Իսպաներենի ինտերակտիվ ուսուցում հայերով</p>
          </div>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-3">
          {/* Sound toggle button */}
          <button 
            id="sound-toggle-btn"
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              playSynthSound('move', !soundEnabled);
            }}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border-2 border-slate-200 text-slate-700 transition-colors shadow-sm"
            title={soundEnabled ? "Անջատել ձայնը" : "Միացնել ձայնը"}
          >
            {soundEnabled ? <Volume2 size={18} className="text-amber-500" /> : <VolumeX size={18} className="text-slate-400" />}
          </button>

          {/* CheatSheet Toggle */}
          <button
            id="cheatsheet-toggle-btn"
            onClick={() => {
              setRulesOpen(true);
              playSynthSound('move', soundEnabled);
            }}
            className="flex items-center gap-1.5 px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 font-extrabold text-xs text-white shadow-[0_4px_0_0_#0d9488] active:translate-y-0.5 transition-all cursor-pointer"
          >
            <BookOpen size={14} />
            <span>Կանոնների Գիրք</span>
          </button>

          {gameState !== 'setup' && (
            <button
              id="restart-game-btn"
              onClick={() => {
                if(window.confirm("Ցանկանու՞մ եք վերագործարկել խաղը սկզբից:")){
                  handleRestart();
                }
              }}
              className="px-3.5 py-2.5 rounded-xl bg-rose-150 hover:bg-rose-200 text-rose-600 border-2 border-rose-300 font-bold transition-all text-xs flex items-center gap-1.5 cursor-pointer shadow-sm shadow-rose-200"
            >
              <RotateCcw size={14} />
              <span className="hidden sm:inline">Վերսկսել</span>
            </button>
          )}
        </div>
      </header>

      {/* GAME SHELL CONTAINER */}
      <main className="flex-1 flex flex-col items-center justify-center p-4 md:p-6 z-10 w-full max-w-7xl mx-auto">
        <AnimatePresence mode="wait">
          
          {/* 1. SETUP SCREEN */}
          {gameState === 'setup' && (
            <motion.div
              key="setup-screen"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              className="w-full max-w-3xl bg-white border-4 border-amber-400/90 backdrop-blur-md rounded-3xl p-6 md:p-10 shadow-2xl relative overflow-hidden text-slate-800"
            >
              {/* Spanish Flag Border Accent */}
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-red-600 via-amber-400 to-red-600" />

              <div className="text-center max-w-xl mx-auto mb-8">
                <span className="px-3 py-1 bg-amber-100 text-amber-800 border-2 border-amber-300 text-[11px] font-black uppercase tracking-widest rounded-full shadow-sm">
                  3D Բրոդիլկա - Ճանապարհորդություն
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold mt-4 mb-4 tracking-tight text-slate-900">
                  Բացահայտիր <span className="text-amber-500">SER</span> և <span className="text-rose-500">ESTAR</span> բայերը
                </h2>
                <p className="text-slate-655 text-sm md:text-base leading-relaxed font-medium">
                  Ճանապարհորդիր Իսպանիայի գեղեցիկ 3D քարտեզով, գտիր կորուսյալ ոսկե սնդուկները և պատասխանիր քերականական հարցերին՝ դառնալու իսպաներենի վարպետ:
                </p>
              </div>

              {/* Setup Form */}
              <div className="space-y-6">
                {/* Name field */}
                <div className="space-y-2">
                  <label className="text-xs uppercase tracking-wider font-extrabold text-slate-500 block">
                    Մուտքագրեք ձեր անունը (կամ թողեք դատարկ)
                  </label>
                  <input
                    id="player-name-input"
                    type="text"
                    maxLength={20}
                    placeholder="Օրինակ՝ Արթուր, Մարիամ..."
                    className="w-full bg-slate-50 border-2 border-slate-200 hover:border-slate-350 focus:border-amber-450 rounded-xl px-4 py-3 text-slate-900 placeholder-slate-400 outline-none transition-all shadow-inner font-semibold"
                  />
                </div>

                {/* Avatar Selection Grid */}
                <div className="space-y-3">
                  <label className="text-xs uppercase tracking-wider font-extrabold text-slate-500 block text-center">
                    Ընտրեք ձեր հերոսին և հատուկ ուժը
                  </label>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    {(Object.keys(AVATAR_SPECS) as AvatarType[]).map((avKey) => {
                      const active = player.avatar === avKey;
                      const spec = AVATAR_SPECS[avKey];
                      return (
                        <button
                          key={avKey}
                          onClick={() => {
                            setPlayer(prev => ({ ...prev, avatar: avKey }));
                            playSynthSound('move', soundEnabled);
                          }}
                          className={`p-4 rounded-2xl border-2 text-left transition-all relative ${
                            active 
                              ? 'bg-amber-50 border-amber-500 shadow-[0_5px_0_0_#d97706] text-slate-900' 
                              : 'bg-white border-slate-200 hover:border-emerald-400 hover:bg-emerald-50 text-slate-700'
                          } cursor-pointer group`}
                        >
                          {/* Selected Check Indicator */}
                          {active && (
                            <span className="absolute top-2 right-2 text-amber-600">
                              <CheckCircle2 size={18} />
                            </span>
                          )}

                          <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{spec.emoji}</div>
                          <div className="font-extrabold text-sm text-slate-900">{spec.nameArm}</div>
                          <div className="text-[10px] text-amber-600 font-bold mb-2">{spec.title}</div>
                          <div className="border-t border-slate-100 pt-2 text-[10px] text-slate-500">
                            🎭 <span className="font-semibold text-slate-700">{spec.buff}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Adventure Start Trigger */}
                <div className="pt-4 flex justify-center">
                  <button
                    id="start-adventure-btn"
                    onClick={() => {
                      const nameField = document.getElementById('player-name-input') as HTMLInputElement | null;
                      handleStartGame(nameField?.value || '', player.avatar);
                    }}
                    className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-amber-500 via-rose-500 to-red-600 hover:from-amber-450 hover:via-rose-450 hover:to-red-500 font-extrabold text-white text-md tracking-wider shadow-lg shadow-rose-950/20 active:translate-y-0.5 transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    🚀 ՍԿՍԵԼ ՃԱՆԱՊԱՐՀՈՐԴՈՒԹՅՈՒՆԸ
                    <ArrowRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {/* 2. PLAYING EXPENSE BOARD */}
          {gameState === 'playing' && (
            <motion.div
              key="playing-screen"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch relative"
            >
              
              {/* LEFT COLUMN: HERO INFORMATION & CONTROLS */}
              <div className="lg:col-span-4 flex flex-col gap-5 justify-between">
                
                {/* Hero profile stat card */}
                <div className="stat-card-vibrant p-5 border-b-8 border-emerald-500 relative overflow-hidden">
                  {/* Decorative corner flash */}
                  <div className={`absolute top-0 right-0 w-16 h-16 opacity-20 rounded-full blur-xl ${AVATAR_SPECS[player.avatar].color}`} />

                  <div className="flex items-center gap-4">
                    <div className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center text-3xl shadow-md ${AVATAR_SPECS[player.avatar].color}`}>
                      {AVATAR_SPECS[player.avatar].emoji}
                    </div>
                    <div>
                      <h3 className="font-extrabold text-base text-slate-900 flex items-center gap-1.5">
                        {player.name}
                        <span className="text-[10px] bg-emerald-100 text-emerald-800 border border-emerald-300 px-2 py-0.5 rounded-full font-mono font-bold">
                          Դիրք: {player.position}
                        </span>
                      </h3>
                      <p className="text-xs text-amber-600 font-extrabold">{AVATAR_SPECS[player.avatar].title}</p>
                    </div>
                  </div>

                  {/* Core Numeric Indicators */}
                  <div className="grid grid-cols-2 gap-3 mt-4 pt-4 border-t border-slate-100">
                    <div className="bg-amber-50/75 p-2.5 rounded-xl border-2 border-amber-200/80 flex items-center gap-2.5 shadow-sm">
                      <div className="p-1 px-1.5 rounded-lg bg-amber-500 text-white font-extrabold text-[10px] uppercase shadow-sm">
                        Ոսկի
                      </div>
                      <span className="font-mono text-base font-extrabold text-amber-700">{player.gold}</span>
                    </div>

                    <div className="bg-emerald-50/75 p-2.5 rounded-xl border-2 border-emerald-200/80 flex items-center gap-2.5 shadow-sm">
                      <div className="p-1 px-1.5 rounded-lg bg-emerald-505 bg-emerald-500 text-white font-extrabold text-[10px] uppercase shadow-sm">
                        XP
                      </div>
                      <span className="font-mono text-base font-extrabold text-emerald-700">{player.score}</span>
                    </div>
                  </div>

                  {/* Energy bar & Lives block */}
                  <div className="mt-4 space-y-3 pt-3 border-t border-slate-100">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700">
                      <span>Կյանքեր (Lives)</span>
                      <div className="flex gap-1 bg-slate-50 border border-slate-200 px-2 py-1 rounded-full">
                        {Array.from({ length: Math.max(0, player.lives) }).map((_, i) => (
                          <Heart key={i} size={14} className="text-red-500 fill-red-500 animate-pulse" />
                        ))}
                        {player.lives <= 0 && <span className="text-red-500 font-black text-[10px] uppercase">💀 S.O.S</span>}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-[11px] font-bold text-slate-500">
                        <span>Էներգիա / Դիմացկունություն</span>
                        <span className="font-black text-slate-800">{player.energy}%</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-amber-500 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${player.energy}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ANIMATED 3D DICE CONTAINER */}
                <div className="stat-card-vibrant p-5 border-b-8 border-sky-500 flex flex-col items-center justify-center gap-4">
                  <div className="text-center">
                    <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Գլորեք 3D Զառը</h4>
                    <p className="text-[10px] text-slate-400 font-bold mt-0.5">Շարժվեք քարտեզով առաջ</p>
                  </div>

                  {/* 3D Visual Cube Scene */}
                  <div className="dice-scene my-2">
                    <div 
                      className={`dice-cube ${isDiceRolling ? 'dice-spinning' : `roll-${diceValue}`}`}
                    >
                      {/* Face 1 */}
                      <div className="dice-face face-1">
                        <div className="dice-dot-container">
                          <div className="dice-dot dot-1" />
                        </div>
                      </div>
                      {/* Face 2 */}
                      <div className="dice-face face-2">
                        <div className="dice-dot-container">
                          <div className="dice-dot dot-2a" />
                          <div className="dice-dot dot-2b" />
                        </div>
                      </div>
                      {/* Face 3 */}
                      <div className="dice-face face-3">
                        <div className="dice-dot-container">
                          <div className="dice-dot dot-3a" />
                          <div className="dice-dot dot-3b" />
                          <div className="dice-dot dot-3c" />
                        </div>
                      </div>
                      {/* Face 4 */}
                      <div className="dice-face face-4">
                        <div className="dice-dot-container">
                          <div className="dice-dot dot-4a" />
                          <div className="dice-dot dot-4b" />
                          <div className="dice-dot dot-4c" />
                          <div className="dice-dot dot-4d" />
                        </div>
                      </div>
                      {/* Face 5 */}
                      <div className="dice-face face-5">
                        <div className="dice-dot-container">
                          <div className="dice-dot dot-5a" />
                          <div className="dice-dot dot-5b" />
                          <div className="dice-dot dot-5c" />
                          <div className="dice-dot dot-5d" />
                          <div className="dice-dot dot-5e" />
                        </div>
                      </div>
                      {/* Face 6 */}
                      <div className="dice-face face-6">
                        <div className="dice-dot-container">
                          <div className="dice-dot dot-6a" />
                          <div className="dice-dot dot-6b" />
                          <div className="dice-dot dot-6c" />
                          <div className="dice-dot dot-6d" />
                          <div className="dice-dot dot-6e" />
                          <div className="dice-dot dot-6f" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Operational Roll Button */}
                  <button
                    id="roll-dice-action-btn"
                    disabled={isDiceRolling}
                    onClick={handleRollDice}
                    className="w-full py-4 px-5 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 hover:from-sky-500 hover:to-sky-400 font-extrabold text-white tracking-widest text-xs uppercase shadow-[0_5px_0_0_#0284c7] transition-all active:translate-y-0.5 active:shadow-sm disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isDiceRolling ? (
                      <>
                        <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                        Գլորվում է...
                      </>
                    ) : (
                      <>
                        🎰 ԳԼՈՐԵԼ ԶԱՌԸ
                      </>
                    )}
                  </button>
                </div>

                {/* GAME LOGGER */}
                <div className="stat-card-vibrant p-4 h-48 border-b-8 border-slate-400 flex flex-col justify-between">
                  <div className="text-xs uppercase font-extrabold tracking-wider text-slate-500 pb-2 border-b border-slate-100 flex justify-between">
                    <span>Ճամփորդական Մատյան</span>
                    <span className="text-slate-400 font-bold font-mono text-[10px]">Log lines</span>
                  </div>
                  <div className="flex-1 overflow-y-auto mt-2 space-y-1.5 text-[11px] pr-1 scrollbar">
                    {gameLog.map((log, index) => (
                      <div 
                        key={index} 
                        className={`py-1 font-semibold ${index === 0 ? 'text-amber-600 font-bold border-l-2 border-amber-500 pl-1.5' : 'text-slate-500'}`}
                      >
                        {log}
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* RIGHT COLUMN: 3D PERSPECTIVE GAME BOARD */}
              <div className="lg:col-span-8 bg-white/95 border-b-8 border-amber-400 backdrop-blur-md rounded-3xl p-4 md:p-6 flex flex-col justify-between min-h-[500px] relative overflow-hidden shadow-xl text-slate-800">
                
                {/* Board Compass Decoration */}
                <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                  <MapPin className="text-amber-500 animate-bounce" size={16} />
                  <span className="text-[11px] font-extrabold text-slate-700 uppercase tracking-wider">
                    Camino de Santiago Map
                  </span>
                </div>

                <div className="absolute top-4 right-4 z-10 text-right">
                  <span className="text-[10px] uppercase tracking-wider bg-amber-100 border border-amber-300 px-3 py-1.5 rounded-xl text-amber-800 inline-block font-black shadow-sm">
                    Մակարդակ: 1 • {BOARD_TILES.length} Վայր
                  </span>
                </div>

                {/* 3D perspectiva stage wrapper */}
                <div className="flex-1 w-full flex items-center justify-center py-8 perspective-board-container relative">
                  
                  {/* Decorative compass rose bg */}
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.06)_0%,transparent_70%)] pointer-events-none" />

                  {/* 3D Rotated flat board element */}
                  <div className="relative w-full aspect-[4/3] max-w-[620px] bg-gradient-to-b from-sky-450 to-emerald-600 border-4 border-amber-450 rounded-[36px] isometric-board p-2 shadow-[0_30px_60px_rgba(15,23,42,0.25)] overflow-hidden">
                    
                    {/* Spain map terrain representation inside */}
                    <div className="absolute inset-0 bg-gradient-to-b from-sky-400/90 to-emerald-500/95" />
                    <div className="grid-floor-vibrant" />
                    
                    {/* Soft winding landscape green pathway contour lines */}
                    <svg className="absolute inset-0 w-full h-full text-white/20 fill-none pointer-events-none stroke-dasharray-[5_5] stroke-[2.5px]">
                      <path d="M 8 78 Q 31 76 42 72 T 78 58 T 50 42 T 14 46 T 38 18 T 92 10" />
                    </svg>

                    {/* PATH TILES */}
                    {BOARD_TILES.map((tile) => {
                      const isCurrent = player.position === tile.id;
                      const isGold = tile.type === 'gold';
                      const isPalace = tile.type === 'palace';
                      const isPassed = player.position > tile.id;

                      return (
                        <div
                          key={tile.id}
                          style={{
                            left: `${tile.x}%`,
                            top: `${tile.y}%`,
                            transform: `translate(-50%, -50%) translateZ(${tile.z}px)`,
                          }}
                          className={`absolute w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-500 select-none z-10 font-bold text-xs ${
                            isCurrent
                              ? 'ring-4 ring-amber-500 ring-offset-2 ring-offset-white scale-125 z-40'
                              : ''
                          }`}
                        >
                          {/* 3D Tile structure */}
                          <div 
                            className={`w-full h-full rounded-lg flex flex-col items-center justify-center border-t relative tile-3d-shadow transition-all ${
                              isCurrent
                                ? 'bg-gradient-to-br from-rose-500 to-amber-500 border-rose-300 text-white shadow-lg'
                                : isPalace
                                ? 'bg-amber-100 border-2 border-amber-500 text-amber-800 animate-pulse font-black'
                                : isGold
                                ? isPassed 
                                  ? 'bg-slate-200/90 border-slate-300 text-slate-400 opacity-60' 
                                  : 'bg-amber-100 border-2 border-amber-500 text-amber-700 gold-glow'
                                : isPassed
                                ? 'bg-white/80 border-slate-200 text-slate-400 opacity-70'
                                : 'bg-white border-2 border-emerald-500 text-emerald-800 hover:bg-emerald-50 hover:text-emerald-950 shadow-sm'
                            }`}
                            title={`${tile.label}: ${tile.description}`}
                          >
                            {/* Inner tile label or icons */}
                            {isPalace ? (
                              <Trophy size={14} className="text-amber-600 animate-bounce" />
                            ) : isGold ? (
                              isPassed ? (
                                <Gift size={12} className="text-slate-400 line-through opacity-50" />
                              ) : (
                                <Sparkle size={13} className="text-amber-500 animate-spin" style={{ animationDuration: '3s' }} />
                              )
                            ) : (
                              <span className="font-mono text-[9px] font-bold">{tile.id}</span>
                            )}

                            {/* Tiny level visual marker if selected */}
                            {isCurrent && (
                              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-base select-none animate-bounce">
                                📍
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}

                    {/* ANIMATED PLAYER AVATAR TOKEN MAP */}
                    {BOARD_TILES.length > 0 && (
                      <motion.div
                        layoutId="avatar-token-3d"
                        className="absolute z-30 pointer-events-none drop-shadow-2xl"
                        style={{
                          left: `${BOARD_TILES[player.position].x}%`,
                          top: `${BOARD_TILES[player.position].y}%`,
                          transform: `translate(-50%, -50%) translateZ(${BOARD_TILES[player.position].z + 18}px)`,
                        }}
                        transition={{ type: "spring", stiffness: 80, damping: 15 }}
                      >
                        {/* Token bubble visual */}
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-650 to-amber-500 p-0.5 shadow-lg border-2 border-white flex items-center justify-center animate-bounce">
                          <span className="text-lg">{AVATAR_SPECS[player.avatar].emoji}</span>
                        </div>
                        {/* Shadow underneath */}
                        <div className="w-4 h-1.5 bg-black/40 rounded-full blur-xs mx-auto mt-0.5 opacity-80" />
                      </motion.div>
                    )}
                  </div>
                </div>

                {/* INFORMATIVE CHEATSHEET BOTTOM GUIDE BAR */}
                <div className="bg-slate-50 py-2.5 px-3 rounded-xl border-2 border-slate-200/80 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-3 font-semibold">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-700">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block animate-ping" />
                    <span>Յուրաքանչյուր ոսկու սալիկին կա քերականական հարց ‘ser/estar’</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-700">
                    <span className="text-amber-600">🟡 Ոսկի = Քերականական Ուժ</span>
                    <span>🏁 Հասիր Վայր 20 հաղթելու համար</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* 3. GRAMMAR QUESTION MODAL / PARCHMENT */}
          {gameState === 'question' && currentQuestion && (
            <motion.div
              key="question-screen"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-white border-4 md:border-8 border-amber-400 rounded-3xl p-4 sm:p-6 md:p-8 shadow-2xl relative text-slate-800"
            >
              {/* Gold glitter effects overhead */}
              <div className="absolute top-[-30px] left-1/2 transform -translate-x-1/2 bg-amber-500 text-slate-950 font-black text-xs px-6 py-2.5 rounded-full shadow-[0_4px_0_0_#d97706] border border-white flex items-center gap-1.5 uppercase tracking-widest z-10">
                <Sparkles size={14} className="animate-pulse" />
                ՈՍԿՈՒ ՄԱՐՏԱՀՐԱՎԵՐ • {currentQuestion.difficulty.toUpperCase()}
              </div>

              {/* Main Content scroll style */}
              <div className="text-center space-y-5 pt-4">
                
                {/* Visual prompt in Armenian */}
                <span className="text-xs font-semibold text-rose-500 uppercase tracking-widest block font-bold">
                  Թարգմանիր նախադասությունը
                </span>

                <div className="bg-slate-50 rounded-2xl p-4 border-2 border-slate-200 max-w-lg mx-auto shadow-inner">
                  <h3 className="text-lg md:text-xl font-extrabold text-slate-900 italic">
                    « {currentQuestion.armenian} »
                  </h3>
                </div>

                {/* Spanish Fill-in-the-Blank Target */}
                <div className="py-2">
                  <span className="text-[10px] text-slate-500 uppercase tracking-widest block mb-2 font-bold">
                    ԻՍՊԱՆԵՐԵՆ ՏԱՐԲԵՐԱԿԸ
                  </span>
                  
                  {/* Styled block with huge font containing blanks with flex-wrap support */}
                  <div className="bg-slate-900 p-4 sm:p-6 rounded-2xl border-4 border-slate-950 max-w-xl mx-auto flex flex-wrap items-center justify-center gap-y-3 gap-x-1.5 text-lg sm:text-xl md:text-2xl font-bold font-mono tracking-wide text-amber-300 shadow-md">
                    {/* Yo ______ de Armenia. */}
                    {currentQuestion.spanish.split('______').map((part, idx, arr) => (
                      <React.Fragment key={idx}>
                        <span className="text-white text-center whitespace-normal break-words">{part}</span>
                        {idx < arr.length - 1 && (
                          <span className={`mx-1 min-w-[70px] sm:min-w-[100px] text-center border-b-4 ${
                            selectedAnswer 
                              ? selectedAnswer.toLowerCase() === currentQuestion.correct.toLowerCase() 
                                ? 'border-green-500 text-green-400' 
                                : 'border-red-500 text-red-500'
                              : 'border-amber-400 text-amber-300 animate-pulse'
                          } px-2 py-0.5 inline-block`}>
                            {selectedAnswer || '_____'}
                          </span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>

                {/* Multiple Choice Option Buttons */}
                {!selectedAnswer ? (
                  <div className="grid grid-cols-2 gap-4 max-w-md mx-auto pt-2">
                    {currentQuestion.options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleSelectAnswer(option)}
                        className="py-4 border-4 border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 bg-white text-slate-900 rounded-2xl font-bold font-mono text-lg transition-all active:scale-95 cursor-pointer shadow-[0_4px_0_0_#e2e8f0] hover:shadow-[0_4px_0_0_#10b981] select-none flex items-center justify-center gap-2 group"
                      >
                        <span>{option}</span>
                        <ChevronRight size={16} className="text-emerald-500 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                      </button>
                    ))}
                  </div>
                ) : (
                  /* Feedbacks and Explanation displays */
                  <div className="space-y-4 max-w-xl mx-auto pt-2">
                    
                    {/* Correct / Incorrect alert */}
                    {answerResult?.isCorrect ? (
                      <div className="bg-emerald-50 border-2 border-emerald-500 p-4 rounded-xl text-emerald-800 text-sm font-bold flex items-center justify-center gap-2 shadow-sm">
                        <CheckCircle2 size={18} className="text-emerald-600" />
                        <span>ՀՐԱՇԱԼԻ Է, ՊԱՏԱՍԽԱՆԸ ՃԻՇՏ Է:</span>
                      </div>
                    ) : (
                      <div className="bg-rose-50 border-2 border-rose-500 p-4 rounded-xl text-rose-800 text-sm font-bold flex flex-col items-center gap-1.5 shadow-sm">
                        <div className="flex items-center gap-2">
                          <XCircle size={18} className="text-red-500" />
                          <span>ՍԽԱԼ ՊԱՏԱՍԽԱՆ:</span>
                        </div>
                        <p className="text-xs text-slate-700 font-medium">
                          Ճիշտ ձևն էր՝ <span className="text-amber-700 font-mono font-black bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-md text-[13px]">{currentQuestion.correct}</span>
                        </p>
                      </div>
                    )}

                    {/* Highly educational grammatical explanation in Armenian */}
                    {answerResult?.showExplanation && (
                      <div className="bg-slate-50 border-2 border-slate-200 p-5 rounded-2xl text-left text-xs md:text-sm space-y-2 leading-relaxed text-slate-800">
                        <span className="text-amber-600 font-extrabold block border-b border-slate-200 pb-1.5">
                          💡 Իսպաներենի կանոն բացատրություն՝
                        </span>
                        <p className="text-slate-600 font-medium">{currentQuestion.explanation}</p>
                        
                        {/* Summary of uses */}
                        <div className="mt-3 pt-2 border-t border-slate-200 grid grid-cols-2 gap-3 text-[10px] text-slate-500 font-bold">
                          <div>
                            <span className="font-extrabold text-amber-600">SER բայը</span> օգտագործվում է մշտական հատկանիշների, ծագման, մասնագիտության և ժամանակի համար։
                          </div>
                          <div>
                            <span className="font-extrabold text-teal-600 font-sans">ESTAR բայը</span> օգտագործվում է ժամանակավոր վիճակների և գտնվելու վայրի (լոկացիայի) համար։
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Proceed step button */}
                    <div className="pt-2 flex justify-center">
                      <button
                        id="dismiss-question-modal-btn"
                        onClick={handleNextTurn}
                        className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-xs transition-transform transform active:scale-95 flex items-center gap-1 cursor-pointer border border-slate-100 shadow-[0_4px_0_0_#1e293b]"
                      >
                        Վերադառնալ քարտեզ
                        <ArrowRight size={14} />
                      </button>
                    </div>

                  </div>
                )}
              </div>
            </motion.div>
          )}

          {/* 4. VICTORY SCREEN */}
          {gameState === 'victory' && (
            <motion.div
              key="victory-screen"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white border-8 border-emerald-500 rounded-3xl p-8 text-center shadow-2xl space-y-6 relative overflow-hidden text-slate-800"
            >
              <div className="absolute top-[-20%] left-[-20%] w-[350px] h-[350px] rounded-full bg-emerald-100/40 blur-[100px]" />
              
              <div className="text-6xl animate-bounce">🏆🇪🇦🏁</div>
              
              <div className="space-y-2">
                <span className="px-3 py-1 bg-emerald-100 text-emerald-800 border-2 border-emerald-300 text-[10px] font-black uppercase tracking-widest rounded-full shadow-sm">
                  Ճանապարհորդության Ավարտ
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  Շնորհավորում ենք՛ {player.name}
                </h2>
                <p className="text-slate-605 text-xs font-semibold">
                  Դուք բարեհաջող հաղթահարեցիք իսպանական ճանապարհը և տիրապետեցիք <span className="text-amber-600 font-extrabold">SER / ESTAR</span> կանոններին:
                </p>
              </div>

              {/* Stats Review Card */}
              <div className="bg-slate-50 p-5 rounded-2xl border-2 border-slate-200 space-y-3.5 shadow-inner">
                <h4 className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Ձեր նվաճումները</h4>
                
                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="bg-white p-3 rounded-xl border-2 border-slate-100 text-center shadow-sm">
                    <span className="text-slate-500 block mb-0.5 font-bold">Հավաքված Ոսկի</span>
                    <span className="font-mono text-base font-black text-amber-600">{player.gold} 🟡</span>
                  </div>
                  <div className="bg-white p-3 rounded-xl border-2 border-slate-100 text-center shadow-sm">
                    <span className="text-slate-500 block mb-0.5 font-bold">Ընդհանուր XP</span>
                    <span className="font-mono text-base font-black text-emerald-600">{player.score} ⭐</span>
                  </div>
                </div>

                <div className="py-2.5 px-3 rounded-lg bg-emerald-100 text-emerald-800 border-2 border-emerald-300 text-[11px] font-bold shadow-sm">
                  🌟 Դուք դարձաք «Իսպաներենի Անպարտելի Ճամփորդ»։
                </div>
              </div>

              <div className="pt-2">
                <button
                  id="restart-victory-btn"
                  onClick={handleRestart}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-emerald-500 to-amber-500 hover:from-emerald-400 hover:to-amber-400 font-extrabold text-white text-xs uppercase tracking-widest shadow-[0_5px_0_0_#059669] active:translate-y-0.5 active:shadow-sm transition-all cursor-pointer"
                >
                  🔄 Վերսկսել Նոր Խաղ
                </button>
              </div>
            </motion.div>
          )}

          {/* 5. GAMEOVER SCREEN */}
          {gameState === 'gameover' && (
            <motion.div
              key="gameover-screen"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white border-8 border-rose-500 rounded-3xl p-8 text-center shadow-2xl space-y-6 relative overflow-hidden text-slate-800"
            >
              <div className="text-6xl animate-pulse">🥀🏰💀</div>
              
              <div className="space-y-1">
                <span className="px-3 py-1 bg-rose-100 text-rose-800 border-2 border-rose-300 text-[10px] font-black uppercase tracking-widest rounded-full">
                  Կյանքերը Սպառվեցին
                </span>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                  Խաղն Ավարտվեց
                </h2>
                <p className="text-rose-600 text-xs font-semibold">
                  Դուք պարտվեցիք, բայց մի հուսահատվեք: Իսպաներեն սովորելը պահանջում է կրկնություն և համբերություն։
                </p>
              </div>

              {/* Tips for next try */}
              <div className="bg-slate-50 p-5 rounded-2xl border-2 border-slate-200 text-left text-xs text-slate-650 space-y-2.5 shadow-inner">
                <span className="font-extrabold text-slate-800 flex items-center gap-1.5 border-b border-slate-200 pb-1.5 animate-pulse">
                  <BookOpen size={14} className="text-teal-500" />
                  Օգտակար խորհուրդներ՝
                </span>
                <p className="font-semibold text-slate-600">
                  1. Խաղը սկսելուց առաջ կարդացեք <span className="text-teal-600 font-bold underline cursor-pointer" onClick={() => setRulesOpen(true)}>Կանոնների Գիրքը</span>, որպեսզի հիշեք SER/ESTAR-ի տարբերությունը։
                </p>
                <p className="font-semibold text-slate-605">
                  2. Ընտրեք <span className="text-amber-600 font-bold">Don Quijote (Ասպետ)</span> կերպարին, ով սկսում է լրացուցիչ +1 կյանքով։
                </p>
              </div>

              <div className="pt-2">
                <button
                  id="restart-gameover-btn"
                  onClick={handleRestart}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-red-500 to-amber-500 hover:from-red-400 hover:to-amber-400 font-extrabold text-white text-xs uppercase tracking-widest shadow-[0_5px_0_0_#b91c1c] active:translate-y-0.5 active:shadow-sm transition-all cursor-pointer"
                >
                  🔄 Փորձել Նորից
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* FOOTER */}
      <footer className="py-6 text-center text-slate-600 text-[10px] font-mono border-t border-slate-200 mt-auto bg-white/70 backdrop-blur-sm shadow-inner">
        <div>Ser o Estar: 3D Adventure App • Իսպաներեն թագավորական ճանապարհ 🇦🇲 🇪🇸</div>
        <div className="mt-1">Կառուցված է React-ով, Tailwind CSS-ով առանց բազմապանակ կառուցվածքների:</div>
      </footer>

      {/* BILINGUAL RULEBOOK DIALOG (MODAL OVERLAY) */}
      <AnimatePresence>
        {rulesOpen && (
          <motion.div
            key="rules-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative flex flex-col max-h-[90vh]"
            >
              {/* Header inside modal */}
              <div className="bg-slate-950 p-5 border-b border-slate-850 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <BookOpen className="text-teal-400" size={18} />
                  <h3 className="font-extrabold text-sm md:text-base text-white uppercase tracking-wider">
                    SER VS ESTAR ԿԱՆՈՆՆԵՐԻ ԳԻՐՔ
                  </h3>
                </div>
                <button 
                  id="close-rules-btn"
                  onClick={() => {
                    setRulesOpen(false);
                    playSynthSound('move', soundEnabled);
                  }}
                  className="text-xs font-bold text-slate-400 hover:text-white px-3 py-1 bg-slate-850 rounded-lg cursor-pointer"
                >
                  Փակել (Close)
                </button>
              </div>

              {/* Scrollable rules list */}
              <div className="flex-1 p-5 md:p-6 overflow-y-auto space-y-6 text-xs md:text-sm leading-relaxed text-slate-300">
                
                {/* Introduction */}
                <p className="bg-slate-950/40 p-3 rounded-xl border border-slate-850 text-slate-400 text-xs text-center font-medium">
                  Իսպաներենում «լինել» թարգմանվող երկու հիմնական բայ կա՝ <span className="text-amber-400 font-bold">SER</span> և <span className="text-teal-400 font-bold">ESTAR</span>։ Դրանց ճիշտ օգտագործումը կախված է նրանից, թե ինչ իրավիճակ կամ հատկություն եք նկարագրում։
                </p>

                {/* 1. SER COLUMN */}
                <div className="space-y-3 bg-gradient-to-r from-amber-950/20 to-transparent p-4 rounded-2xl border border-amber-900/35">
                  <h4 className="font-black text-amber-400 flex items-center gap-1.5 text-sm">
                    <span>👑 1. SER</span> (Սովորաբար մշտական հատկություններ և ինքնություն)
                  </h4>
                  
                  {/* Conjugation list */}
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-850/60 font-mono text-xs flex flex-wrap gap-x-6 gap-y-1.5 text-amber-200">
                    <div>yo <b>soy</b> (ես եմ)</div>
                    <div>tú <b>eres</b> (դու ես)</div>
                    <div>él/ella <b>es</b> (նա է)</div>
                    <div>nosotros <b>somos</b> (մենք ենք)</div>
                    <div>vosotros <b>sois</b> (դուք եք)</div>
                    <div>ellos/ellas <b>son</b> (նրանք են)</div>
                  </div>

                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Օգտագործման կանոնը՝ D.O.C.T.O.R.</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-300 text-xs md:text-sm">
                    <li><b>D - Description</b> (Նկարագրություն) — <i>Yo soy alto.</i> (Ես բարձրահասակ եմ)</li>
                    <li><b>O - Occupation</b> (Մասնագիտություն) — <i>Él es doctor.</i> (Նա բժիշկ է)</li>
                    <li><b>C - Characteristic</b> (Բնավորություն/Գույն) — <i>El coche es rojo.</i> (Մեքենան կարմիր է)</li>
                    <li><b>T - Time/Fecha</b> (Ժամանակ/Ամսաթիվ) — <i>Hoy es lunes.</i> (Այսօր երկուշաբթի է)</li>
                    <li><b>O - Origen</b> (Ծագում/Ծննդավայր) — <i>Nosotros somos de Armenia.</i> (Մենք Հայաստանից ենք)</li>
                    <li><b>R - Relación</b> (Հարաբերություններ) — <i>Ellos son amigos.</i> (Նրանք ընկերներ են)</li>
                  </ul>
                </div>

                {/* 2. ESTAR COLUMN */}
                <div className="space-y-3 bg-gradient-to-r from-teal-950/20 to-transparent p-4 rounded-2xl border border-teal-900/35">
                  <h4 className="font-black text-teal-400 flex items-center gap-1.5 text-sm">
                    <span>📍 2. ESTAR</span> (Սովորաբար ժամանակավոր վիճակներ և տեղակայումներ)
                  </h4>
                  
                  {/* Conjugation list */}
                  <div className="bg-slate-950/60 p-3 rounded-xl border border-slate-850/60 font-mono text-xs flex flex-wrap gap-x-6 gap-y-1.5 text-teal-200">
                    <div>yo <b>estoy</b> (ես եմ)</div>
                    <div>tú <b>estás</b> (դու ես)</div>
                    <div>él/ella <b>está</b> (նա է)</div>
                    <div>nosotros <b>estamos</b> (մենք ենք)</div>
                    <div>vosotros <b>estáis</b> (դուք եք)</div>
                    <div>ellos/ellas <b>están</b> (նրանք են)</div>
                  </div>

                  <p className="text-slate-400 text-xs font-bold uppercase tracking-wider">Օգտագործման կանոնը՝ P.L.A.C.E.</p>
                  <ul className="list-disc pl-5 space-y-1 text-slate-300 text-xs md:text-sm">
                    <li><b>P - Position</b> (Ֆիզիկական դիրք) — <i>El libro está en la mesa.</i> (Գիրքը սեղանին է)</li>
                    <li><b>L - Location</b> (Գտնվելու վայր) — <i>Estamos en Ereván.</i> (Մենք Երևանում ենք)</li>
                    <li><b>A - Action</b> (Կատարվող գործողություն) — <i>Estoy comiendo.</i> (Ես ուտում եմ)</li>
                    <li><b>C - Condition</b> (Ժամանակավոր ֆիզիկական վիճակ) — <i>La sopa está fría.</i> (Ապուրը սառն է)</li>
                    <li><b>E - Emotion</b> (Ժամանակավոր տրամադրություն) — <i>Ella está triste.</i> (Նա տխուր է)</li>
                  </ul>
                </div>

                {/* Interesting exception note */}
                <div className="bg-rose-950/20 p-4 rounded-2xl border border-rose-950 text-xs">
                  <span className="font-bold text-rose-400 block mb-1">💡 ԿԱՐԵՎՈՐ ԲԱՑԱՌՈՒԹՅՈՒՆ (VERDE ՕՐԻՆԱԿՈՎ)՝</span>
                  Խնձորի վրա կանաչ գույն նկարագրելիս SER բայը նշանակում է սորտով կանաչ խնձոր (Es verde): Իսկ ESTAR-ը նշանակում է խակ խնձոր (Está verde), որը հասունանալիս կկարմրի։ Սա նկարագրում է ժամանակավոր վիճակ։
                </div>

              </div>

              {/* Footer button inside modal */}
              <div className="bg-slate-950 p-4 border-t border-slate-850 text-center">
                <button
                  id="close-rules-bottom-btn"
                  onClick={() => {
                    setRulesOpen(false);
                    playSynthSound('move', soundEnabled);
                  }}
                  className="px-6 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 font-bold text-xs text-white cursor-pointer shadow-md shadow-emerald-950/20 active:scale-95 transition-all inline-block"
                >
                  Հասկանալի է, շարունակենք խաղը!
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
