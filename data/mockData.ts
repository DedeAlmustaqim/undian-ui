import { PrizeCategory, Participant } from '../types/prize';

// Generate mock participants
const generateParticipants = (count: number): Participant[] => {
  const names = [
    'Budi Santoso', 'Siti Rahmawati', 'Ahmad Wijaya', 'Dewi Lestari', 'Eko Prasetyo',
    'Fitri Handayani', 'Gunawan Susanto', 'Heni Kurniawan', 'Indra Permana', 'Joko Widodo',
    'Kartika Sari', 'Lina Marlina', 'Made Suteja', 'Nurul Hidayah', 'Omar Bakri',
    'Putri Wulandari', 'Rizki Ramadan', 'Sinta Dewi', 'Tono Sugiarto', 'Usman Hakim',
    'Vina Amelia', 'Wahyu Setiawan', 'Xenia Putri', 'Yanto Kusuma', 'Zahra Amalia',
    'Andi Rahman', 'Bella Safitri', 'Candra Wijaya', 'Dian Pertiwi', 'Edi Gunawan',
    'Fajar Ramadhan', 'Gita Puspita', 'Hadi Wijaya', 'Ika Sari', 'Jaya Kusuma',
    'Kiki Amelia', 'Lukman Hakim', 'Maya Sari', 'Nanda Pratama', 'Oki Setiawan',
    'Pandu Wijaya', 'Qori Salsabila', 'Rian Hidayat', 'Sari Melati', 'Tika Rahayu',
    'Ucok Baba', 'Vino Bastian', 'Wawan Setiawan', 'Yudi Latief', 'Zaki Permana'
  ];

  // Generate unique coupon codes
  const generateCouponCode = (index: number): string => {
    const prefix = 'COUP';
    const number = String(index + 1).padStart(4, '0');
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const suffix = chars.charAt(index % chars.length) + chars.charAt(Math.floor(index / chars.length) % chars.length);
    return `${prefix}-${number}-${suffix}`;
  };

  return Array.from({ length: count }, (_, i) => ({
    id: `participant-${i + 1}`,
    name: names[i % names.length] + (i >= names.length ? ` ${Math.floor(i / names.length) + 1}` : ''),
    couponCode: generateCouponCode(i)
  }));
};

const allParticipants = generateParticipants(50);

export const prizeCategories: PrizeCategory[] = [
  {
    id: 'main-prize',
    name: 'Hadiah Utama',
    description: 'Sepeda Listrik',
    winnerCount: 2,
    winners: [],
    participants: [...allParticipants]
  },
  {
    id: 'second-prize',
    name: 'Hadiah Kedua',
    description: 'Smartphone',
    winnerCount: 3,
    winners: [],
    participants: [...allParticipants]
  },
  {
    id: 'third-prize',
    name: 'Hadiah Ketiga',
    description: 'Smart Watch',
    winnerCount: 5,
    winners: [],
    participants: [...allParticipants]
  },
  {
    id: 'consolation-prize',
    name: 'Hadiah Hiburan',
    description: 'Voucher Belanja Rp 500.000',
    winnerCount: 10,
    winners: [],
    participants: [...allParticipants]
  }
];