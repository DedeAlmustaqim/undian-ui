import { motion } from 'motion/react';
import { Play, Square, ArrowLeft, Settings, Info, Trophy, Users } from 'lucide-react';
import { Button } from './ui/button';
import { PrizeCategory } from '../types/prize';

interface ControlPageProps {
  categories: PrizeCategory[];
  isDrawing: boolean;
  currentCategory: string | null;
  onStart: () => void;
  onStop: () => void;
  onBack: () => void;
  onSelectCategory: (categoryId: string) => void;
}

export function ControlPage({
  categories,
  isDrawing,
  currentCategory,
  onStart,
  onStop,
  onBack,
  onSelectCategory
}: ControlPageProps) {
  const currentCategoryData = categories.find(c => c.id === currentCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="w-5 h-5 mr-2" />
              Kembali
            </Button>
            <div className="flex-1">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                  <Settings className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h1>Panel Kontrol</h1>
                  <p className="text-gray-600">Kontrol pengundian hadiah</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 gap-8">
          {/* Left Column - Status & Controls */}
          <div className="space-y-6">
            {/* Current Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Info className="w-6 h-6 text-blue-600" />
                </div>
                <h2>Status Saat Ini</h2>
              </div>
              
              {currentCategoryData ? (
                <div className="space-y-4">
                  <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-200">
                    <p className="text-sm text-gray-600 mb-2">Kategori Aktif</p>
                    <p className="text-gray-900 mb-1">{currentCategoryData.name}</p>
                    <p className="text-sm text-gray-600">{currentCategoryData.description}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Status Pengundian</p>
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${
                        isDrawing
                          ? 'bg-green-100 text-green-700'
                          : 'bg-gray-200 text-gray-700'
                      }`}>
                        {isDrawing ? '● Sedang Mengundi' : '○ Siap'}
                      </span>
                    </div>
                    
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Jumlah Pemenang</p>
                      <p className="text-purple-700">{currentCategoryData.winnerCount} orang</p>
                    </div>
                  </div>

                  {currentCategoryData.winners.length > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <p className="text-green-700">
                        ✓ Pengundian sudah selesai - {currentCategoryData.winners.length} pemenang terpilih
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Trophy className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-600 mb-2">Belum ada kategori dipilih</p>
                  <p className="text-sm text-gray-500">Pilih kategori di bawah untuk memulai</p>
                </div>
              )}
            </motion.div>

            {/* Control Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
            >
              <h2 className="mb-6">Kontrol Pengundian</h2>
              
              <div className="space-y-3">
                <Button
                  onClick={onStart}
                  disabled={!currentCategoryData || isDrawing}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white disabled:opacity-50 disabled:cursor-not-allowed h-16"
                >
                  <Play className="w-6 h-6 mr-3" />
                  <div className="text-left flex-1">
                    <p>Mulai Pengundian</p>
                    <p className="text-sm text-white/80">Klik untuk memulai mengundi</p>
                  </div>
                </Button>

                <Button
                  onClick={onStop}
                  disabled={!isDrawing}
                  variant="destructive"
                  className="w-full disabled:opacity-50 disabled:cursor-not-allowed h-16"
                >
                  <Square className="w-6 h-6 mr-3" />
                  <div className="text-left flex-1">
                    <p>Stop Pengundian</p>
                    <p className="text-sm text-white/80">Hentikan pengundian</p>
                  </div>
                </Button>
              </div>
            </motion.div>

            {/* Instructions */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200 rounded-2xl p-6"
            >
              <p className="text-blue-900 mb-4">💡 Petunjuk Penggunaan</p>
              <ul className="space-y-2 text-sm text-blue-800">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Pilih kategori dari daftar di samping</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Klik "Mulai Pengundian" untuk memulai</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Klik "Stop Pengundian" untuk menghentikan lebih awal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Pemenang akan ditampilkan otomatis dengan efek surprise</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-0.5">•</span>
                  <span>Gunakan fitur reroll jika pemenang tidak memenuhi syarat</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Right Column - Categories */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200"
            >
              <h2 className="mb-6">Pilih Kategori</h2>
              
              <div className="space-y-3">
                {categories.map((category, index) => (
                  <motion.button
                    key={category.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + index * 0.05 }}
                    onClick={() => onSelectCategory(category.id)}
                    disabled={isDrawing}
                    className={`w-full text-left p-5 rounded-xl border-2 transition-all ${
                      currentCategory === category.id
                        ? 'border-purple-500 bg-gradient-to-r from-purple-50 to-pink-50 shadow-md'
                        : 'border-gray-200 bg-white hover:border-purple-300 hover:shadow-sm'
                    } ${isDrawing ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="text-gray-900">{category.name}</p>
                          {currentCategory === category.id && (
                            <span className="px-2 py-0.5 bg-purple-500 text-white text-xs rounded-full">
                              Aktif
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{category.description}</p>
                      </div>
                      <Trophy className={`w-6 h-6 flex-shrink-0 ml-3 ${
                        currentCategory === category.id ? 'text-purple-500' : 'text-gray-400'
                      }`} />
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Trophy className="w-4 h-4 text-yellow-500" />
                        <span>{category.winnerCount} pemenang</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-blue-500" />
                        <span>{category.participants.length} peserta</span>
                      </div>
                    </div>

                    {category.winners.length > 0 && (
                      <div className="mt-3 pt-3 border-t border-gray-200">
                        <p className="text-sm text-green-600">
                          ✓ Sudah diundi - {category.winners.length} pemenang
                        </p>
                      </div>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Summary Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-lg p-6 text-white"
            >
              <p className="mb-4">📊 Statistik Pengundian</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                  <p className="text-2xl mb-1">{categories.length}</p>
                  <p className="text-sm text-white/90">Total Kategori</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                  <p className="text-2xl mb-1">
                    {categories.reduce((sum, cat) => sum + cat.winners.length, 0)}
                  </p>
                  <p className="text-sm text-white/90">Pemenang Terpilih</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                  <p className="text-2xl mb-1">
                    {categories.reduce((sum, cat) => sum + cat.winnerCount, 0)}
                  </p>
                  <p className="text-sm text-white/90">Total Hadiah</p>
                </div>
                <div className="bg-white/20 rounded-lg p-4 backdrop-blur-sm">
                  <p className="text-2xl mb-1">
                    {categories.filter(cat => cat.winners.length > 0).length}
                  </p>
                  <p className="text-sm text-white/90">Kategori Selesai</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
