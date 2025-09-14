export interface InseminationRecord {
  date: string;
  technician: string;
  result: 'Successful' | 'Failed';
  notes?: string;
}

export interface MedicalTest {
  date: string;
  test_type: string;
  result: 'Positive' | 'Negative';
  notes?: string;
}

export interface Delivery {
  date: string;
  calf_id: string;
  gender: 'Male' | 'Female';
  notes?: string;
}

export interface MilkingHistory {
  date: string;
  milk_yield: number;
  quality: 'Grade A' | 'Grade B' | 'Grade C';
  notes?: string;
}

export interface TimelineEvent {
  date: string;
  type: 'insemination' | 'pregnancy_test' | 'delivery' | 'medical';
  description: string;
}

export interface Cow {
  cow_id: string;
  breed: string;
  purchased_from: string;
  first_delivery_date?: string;
  last_checkup?: string;
  health_status: string;
  last_insemination_date?: string;
  milk_yield?: string;
  age: number;
  status: 'Active' | 'Inactive' | 'Dry';
  milking_status?: 'Active' | 'Dry';
  last_test_result?: 'Positive' | 'Negative';
  next_delivery_date?: string;
  insemination_records?: InseminationRecord[];
  medical_tests?: MedicalTest[];
  deliveries?: Delivery[];
  milking_history?: MilkingHistory[];
  timeline?: TimelineEvent[];
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export interface DashboardStats {
  totalCows: number;
  healthyCows: number;
  sickCows: number;
  totalMilkYield: number;
  averageMilkYield: number;
  recentInseminations: number;
  breedDistribution: { [key: string]: number };
  healthStatusDistribution: { [key: string]: number };
}