export interface Participant {
  id: string;
  name: string;
  couponCode: string;
}

export interface PrizeCategory {
  id: string;
  name: string;
  description: string;
  winnerCount: number;
  winners: Participant[];
  participants: Participant[];
}

export interface DrawingState {
  isDrawing: boolean;
  currentCategory: string | null;
}