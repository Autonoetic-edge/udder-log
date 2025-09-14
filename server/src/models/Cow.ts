import mongoose, { Schema, Document, Types } from 'mongoose';

// Define subdocument schemas first
const inseminationRecordSchema = new Schema({
  date: String,
  technician: String,
  result: String,
  notes: String
});

const medicalTestSchema = new Schema({
  date: String,
  test_type: String,
  result: String,
  notes: String
});

const deliverySchema = new Schema({
  date: String,
  calf_id: String,
  gender: String,
  notes: String
});

const timelineEventSchema = new Schema({
  date: String,
  type: String,
  description: String
});

export interface ICow extends Document {
  cow_id: string;
  breed: string;
  purchased_from?: string;
  first_delivery_date?: Date;
  last_checkup?: Date;
  health_status: string;
  last_insemination_date?: Date;
  milk_yield?: string;
  age?: number;
  status?: string;
  milking_status?: string;
  last_test_result?: string;
  next_delivery_date?: string;
  insemination_records: Types.DocumentArray<Document>;
  medical_tests: Types.DocumentArray<Document>;
  deliveries: Types.DocumentArray<Document>;
  timeline: Types.DocumentArray<Document>;
}

const cowSchema = new Schema<ICow>({
  cow_id: { type: String, required: true, unique: true },
  breed: { type: String, required: true },
  purchased_from: String,
  first_delivery_date: Date,
  last_checkup: Date,
  health_status: {
    type: String,
    enum: ['Healthy', 'Sick', 'Pregnant', 'Other'],
   
  },
  last_insemination_date: Date,
  milk_yield: String,
  age: Number,
  status: String,
  
  insemination_records: [inseminationRecordSchema],
  medical_tests: [medicalTestSchema],
  deliveries: [deliverySchema],
  timeline: [timelineEventSchema]
}, {
  timestamps: true
});

export const CowModel = mongoose.model<ICow>('Cow', cowSchema);