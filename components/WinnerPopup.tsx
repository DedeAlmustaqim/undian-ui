import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, X, RefreshCw } from 'lucide-react';
import { Participant } from '../types/prize';
import { Button } from './ui/button';

interface WinnerPopupProps {
  isOpen: boolean;
  winners: Participant[];
  categoryName: string;
  onClose: () => void;
  onReroll: (index: number) => void;
  onRerollAll: () => void;
}

export function WinnerPopup({ isOpen, winners, categoryName, onClose, onReroll, onRerollAll }: WinnerPopupProps) {
  const [confetti, setConfetti] = useState<Array<{ id: number; x: number; delay: number; duration: number }>>([]);

  useEffect(() => {
    if (isOpen) {
      // Generate confetti particles
      const particles = Array.from({ length: 50 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2 + Math.random() * 2
      }));
      setConfetti(particles);
    }
  }, [isOpen, winners]); // Re-trigger confetti when winners change

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-50"
            onClick={onClose}
          />

          {/* Confetti */}
          <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
            {confetti.map((particle) => (
              <motion.div
                key={particle.id}
                initial={{ y: -20, x: `${particle.x}%`, opacity: 1, rotate: 0 }}
                animate={{
                  y: '100vh',
                  rotate: 360,
                  opacity: 0
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  ease: 'linear'
                }}
                className="absolute w-3 h-3 rounded-full"
                style={{
                  backgroundColor: ['#FFD700', '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A'][particle.id % 5]
                }}
              />
            ))}
          </div>

          {/* Popup */}
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 180 }}
              transition={{ type: 'spring', duration: 0.8, bounce: 0.5 }}
              className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-auto pointer-events-auto"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-8 text-center relative">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="absolute top-4 right-4 text-white hover:bg-white/20"
                >
                  <X className="w-5 h-5" />
                </Button>
                
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: 'spring', bounce: 0.6 }}
                >
                  <Trophy className="w-20 h-20 mx-auto text-white mb-4" />
                </motion.div>
                
                <motion.h2
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-white text-center"
                >
                  🎉 Selamat! 🎉
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-white/90 mt-2"
                >
                  {categoryName}
                </motion.p>
              </div>

              {/* Winners List */}
              <div className="p-8">
                <h3 className="text-center mb-6">Pemenang</h3>
                
                <div className="space-y-4">
                  {winners.map((winner, index) => (
                    <motion.div
                      key={winner.id}
                      initial={{ opacity: 0, x: -50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.7 + index * 0.1 }}
                      className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-6 border-2 border-yellow-200"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white">
                          {index + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-600 text-sm">Nama Pemenang</p>
                          <p className="mt-1">{winner.name}</p>
                          <p className="text-sm text-gray-500 font-mono mt-1">{winner.couponCode}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            onClick={() => onReroll(index)}
                            variant="outline"
                            size="sm"
                            className="border-orange-300 text-orange-700 hover:bg-orange-50"
                          >
                            <RefreshCw className="w-4 h-4 mr-1" />
                            Reroll
                          </Button>
                          <Trophy className="w-6 h-6 text-yellow-500" />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + winners.length * 0.1 }}
                  className="mt-8 space-y-3"
                >
                  <div className="flex gap-3 justify-center">
                    <Button
                      onClick={onRerollAll}
                      variant="outline"
                      className="border-orange-300 text-orange-700 hover:bg-orange-50"
                    >
                      <RefreshCw className="w-4 h-4 mr-2" />
                      Reroll Semua
                    </Button>
                    <Button
                      onClick={onClose}
                      className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white px-8"
                    >
                      Tutup
                    </Button>
                  </div>
                  <p className="text-sm text-gray-500 text-center">
                    Gunakan reroll jika pemenang tidak memenuhi syarat
                  </p>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}