export interface PatientData {
  species: 'dog' | 'cat';
  weight: string;
}

export interface FluidInput {
  dehydration: number;
  ongoingLoss: string;
  potassium: string;
  bagSize: number;
}

export interface KSupplementResult {
  bagName: string;
  volume: number;
  addAmount: string;
  totalK: string;
  isLRS: boolean;
}

export interface FluidResult {
  maintenance: number;
  deficit: number;
  ongoing: number;
  total24h: number;
  hourlyRate: number;
  mlPerKgH: number;
  bagSize: number;
  bagDuration: string;
  kTarget: number;
  kStatusText: string;
  kStatusClass: string;
  kSupplements: KSupplementResult[];
  maxSafeK: number;
  currentKRate: number;
  showSafetyWarning: boolean;
  species: 'dog' | 'cat';
  date: string;
}
