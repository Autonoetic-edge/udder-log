export interface InseminationRecord {
  date: string;
  technician: string;
  result: string;
  notes?: string; // Make notes optional
}

export interface MedicalTest {
  date: string;
  test_type: string;
  result: string;
  notes?: string; // Make notes optional
}

export interface Delivery {
  date: string;
  calf_id: string;
  gender: string;
  notes?: string; // Make notes optional
}

export interface TimelineEvent {
  date: string;
  type: string;
  description: string;
}

export interface Cow {
  cow_id: string;
  breed?: string;
  purchased_from?: string;
  first_delivery_date?: string;
  last_checkup?: string;
  health_status?: 'Healthy' | 'Sick' | 'Pregnant' | 'Other';
  last_insemination_date?: string;
  milk_yield?: string;
  notes?: string;
  insemination_records?: InseminationRecord[];
  medical_tests?: MedicalTest[];
  deliveries?: Delivery[];
  timeline?: TimelineEvent[];
}