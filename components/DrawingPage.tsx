import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { PrizeCategory, Participant } from '../types/prize';
import { WinnerPopup } from './WinnerPopup';

interface DrawingPageProps {
  category: PrizeCategory;
  isDrawing: boolean;
  onBack: () => void;
  onDrawingComplete: (winners: Participant[]) => void;
}

export function DrawingPage({ category, isDrawing, onBack, onDrawingComplete }: DrawingPageProps) {
  const [displayedParticipants, setDisplayedParticipants] = useState<Participant[]>([]);
  const [winners, setWinners] = useState<Participant[]>([]);
  const [showWinners, setShowWinners] = useState(false);
  const [excludedParticipants, setExcludedParticipants] = useState<Set<string>>(new Set());
  const rollingInterval = useRef<NodeJS.Timeout | null>(null);
  const drawingTimeout = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isDrawing) {
      startRolling();
    } else {
      stopRolling();
    }

    return () => {
      if (rollingInterval.current) clearInterval(rollingInterval.current);
      if (drawingTimeout.current) clearTimeout(drawingTimeout.current);
    };
  }, [isDrawing]);

  const startRolling = () => {
    // Initialize displayed slots
    const slots = Array(category.winnerCount).fill('').map(() => 
      category.participants[Math.floor(Math.random() * category.participants.length)]
    );
    setDisplayedParticipants(slots);

    // Start rapid rolling effect
    rollingInterval.current = setInterval(() => {
      const newSlots = Array(category.winnerCount).fill('').map(() => 
        category.participants[Math.floor(Math.random() * category.participants.length)]
      );
      setDisplayedParticipants(newSlots);
    }, 100);

    // Stop after 3-5 seconds and select winners
    const duration = 3000 + Math.random() * 2000;
    drawingTimeout.current = setTimeout(() => {
      stopRolling();
      selectWinners();
    }, duration);
  };

  const stopRolling = () => {
    if (rollingInterval.current) {
      clearInterval(rollingInterval.current);
      rollingInterval.current = null;
    }
  };

  const selectWinners = () => {
    // Randomly select winners excluding already selected ones
    const availableParticipants = category.participants.filter(
      p => !excludedParticipants.has(p.id)
    );
    const shuffled = [...availableParticipants].sort(() => Math.random() - 0.5);
    const selectedWinners = shuffled.slice(0, category.winnerCount);
    
    setWinners(selectedWinners);
    setDisplayedParticipants(selectedWinners);
    
    // Show popup after a short delay
    setTimeout(() => {
      setShowWinners(true);
      onDrawingComplete(selectedWinners);
    }, 500);
  };

  const handleReroll = (index: number) => {
    // Exclude current winner and select a new one
    const currentWinner = winners[index];
    setExcludedParticipants(prev => new Set([...prev, currentWinner.id]));
    
    // Get available participants
    const availableParticipants = category.participants.filter(
      p => !excludedParticipants.has(p.id) && 
           p.id !== currentWinner.id &&
           !winners.some((w, i) => i !== index && w.id === p.id)
    );
    
    if (availableParticipants.length === 0) {
      alert('Tidak ada peserta lain yang tersedia untuk reroll');
      return;
    }
    
    // Select random new winner
    const newWinner = availableParticipants[Math.floor(Math.random() * availableParticipants.length)];
    
    // Update winners array
    const newWinners = [...winners];
    newWinners[index] = newWinner;
    setWinners(newWinners);
    setDisplayedParticipants(newWinners);
    
    // Update parent
    onDrawingComplete(newWinners);
  };

  const handleRerollAll = () => {
    // Clear excluded and reselect all winners
    setExcludedParticipants(new Set());
    
    const shuffled = [...category.participants].sort(() => Math.random() - 0.5);
    const selectedWinners = shuffled.slice(0, category.winnerCount);
    
    setWinners(selectedWinners);
    setDisplayedParticipants(selectedWinners);
    onDrawingComplete(selectedWinners);
  };

  const handleClosePopup = () => {
    setShowWinners(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali
            </Button>
            <div className="flex-1">
              <h1>{category.name}</h1>
              <p className="text-gray-600">{category.description}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Drawing Area */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Category Info */}
          <div className="text-center mb-12">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="inline-block bg-white rounded-2xl shadow-lg p-8 mb-8"
            >
              <p className="text-gray-600 mb-2">Jumlah Pemenang</p>
              <p className="text-6xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                {category.winnerCount}
              </p>
            </motion.div>

            {isDrawing && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-600"
              >
                Mengundi pemenang...
              </motion.p>
            )}
          </div>

          {/* Rolling Display */}
          <div className="grid gap-6 mb-8" style={{
            gridTemplateColumns: `repeat(${Math.min(category.winnerCount, 3)}, 1fr)`
          }}>
            {displayedParticipants.map((participant, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="relative"
              >
                <div className={`bg-white rounded-2xl shadow-xl p-8 border-4 ${
                  isDrawing ? 'border-purple-400' : 'border-green-400'
                } overflow-hidden`}>
                  <div className="absolute top-4 right-4 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-sm">
                    {index + 1}
                  </div>
                  
                  <p className="text-gray-500 text-sm mb-3">Pemenang #{index + 1}</p>
                  
                  <motion.div
                    animate={isDrawing ? {
                      y: [0, -10, 0]
                    } : {}}
                    transition={{
                      duration: 0.3,
                      repeat: isDrawing ? Infinity : 0,
                      repeatType: 'loop'
                    }}
                    className="min-h-[4rem]"
                  >
                    <div className="text-center">
                      <p className={`mb-1 ${
                        isDrawing ? 'text-purple-600' : 'text-green-600'
                      }`}>
                        {participant.name || '???'}
                      </p>
                      {participant.couponCode && (
                        <p className="text-sm text-gray-500 font-mono">
                          {participant.couponCode}
                        </p>
                      )}
                    </div>
                  </motion.div>

                  {!isDrawing && participant.name && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="mt-4 text-center"
                    >
                      <span className="inline-block bg-green-100 text-green-700 px-4 py-2 rounded-full text-sm">
                        ✓ Terpilih
                      </span>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Status */}
          {isDrawing && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-3 bg-white rounded-full px-6 py-3 shadow-lg">
                <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse" />
                <p className="text-gray-700">Sedang mengundi...</p>
              </div>
            </motion.div>
          )}

          {!isDrawing && winners.length > 0 && !showWinners && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-3 bg-green-500 text-white rounded-full px-6 py-3 shadow-lg">
                <span>✓</span>
                <p>Pengundian selesai!</p>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Winner Popup */}
      <WinnerPopup
        isOpen={showWinners}
        winners={winners}
        categoryName={`${category.name} - ${category.description}`}
        onClose={handleClosePopup}
        onReroll={handleReroll}
        onRerollAll={handleRerollAll}
      />
    </div>
  );
}