import { motion } from 'motion/react';
import { Gift, Trophy, Users, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { PrizeCategory } from '../types/prize';

interface HomePageProps {
  categories: PrizeCategory[];
  onSelectCategory: (categoryId: string) => void;
  onOpenControl: () => void;
}

export function HomePage({ categories, onSelectCategory, onOpenControl }: HomePageProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                <Trophy className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1>Pengundian Hadiah</h1>
                <p className="text-gray-600">Sistem Undian Random</p>
              </div>
            </div>
            <Button
              onClick={onOpenControl}
              variant="outline"
              className="border-purple-300 text-purple-700 hover:bg-purple-50"
            >
              Panel Kontrol
            </Button>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h2 className="mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Selamat Datang di Pengundian Hadiah
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Pilih kategori hadiah di bawah untuk memulai pengundian. Sistem akan memilih pemenang secara acak dan adil.
          </p>
        </motion.div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow overflow-hidden border-2 border-transparent hover:border-purple-200">
                {/* Card Header */}
                <div className={`p-6 ${
                  index === 0 ? 'bg-gradient-to-r from-yellow-400 to-orange-500' :
                  index === 1 ? 'bg-gradient-to-r from-purple-500 to-pink-500' :
                  index === 2 ? 'bg-gradient-to-r from-blue-500 to-cyan-500' :
                  'bg-gradient-to-r from-green-500 to-emerald-500'
                }`}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="text-white mb-1">{category.name}</h3>
                      <p className="text-white/90">{category.description}</p>
                    </div>
                    <Gift className="w-8 h-8 text-white flex-shrink-0 ml-4" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <div className="flex items-center gap-6 mb-6">
                    <div className="flex items-center gap-2 text-gray-600">
                      <Trophy className="w-5 h-5 text-purple-500" />
                      <div>
                        <p className="text-sm text-gray-500">Jumlah Pemenang</p>
                        <p className="text-purple-700">{category.winnerCount} orang</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600">
                      <Users className="w-5 h-5 text-blue-500" />
                      <div>
                        <p className="text-sm text-gray-500">Total Peserta</p>
                        <p className="text-blue-700">{category.participants.length} orang</p>
                      </div>
                    </div>
                  </div>

                  {category.winners.length > 0 && (
                    <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm text-green-700">
                        ✓ Sudah diundi - {category.winners.length} pemenang terpilih
                      </p>
                    </div>
                  )}

                  <Button
                    onClick={() => onSelectCategory(category.id)}
                    className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white"
                  >
                    {category.winners.length > 0 ? 'Lihat Hasil' : 'Mulai Pengundian'}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-12 text-center"
        >
          <div className="inline-block bg-white rounded-2xl shadow-lg p-8 max-w-2xl">
            <h3 className="mb-4">Cara Menggunakan</h3>
            <div className="grid md:grid-cols-3 gap-6 text-left">
              <div>
                <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center mb-3">
                  1
                </div>
                <p className="text-gray-600">Pilih kategori hadiah yang ingin diundi</p>
              </div>
              <div>
                <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center mb-3">
                  2
                </div>
                <p className="text-gray-600">Gunakan panel kontrol untuk memulai pengundian</p>
              </div>
              <div>
                <div className="w-10 h-10 bg-purple-100 text-purple-700 rounded-full flex items-center justify-center mb-3">
                  3
                </div>
                <p className="text-gray-600">Lihat hasil pemenang dengan efek surprise!</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
