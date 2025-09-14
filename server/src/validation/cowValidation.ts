import Joi from 'joi';

// Sub-schema validations
const inseminationRecordSchema = Joi.object({
  date: Joi.string().required(),
  technician: Joi.string().required(),
  result: Joi.string().valid('Successful', 'Failed').required(),
  notes: Joi.string().optional()
});

const medicalTestSchema = Joi.object({
  date: Joi.string().required(),
  test_type: Joi.string().required(),
  result: Joi.string().valid('Positive', 'Negative').required(),
  notes: Joi.string().optional()
});

const deliverySchema = Joi.object({
  date: Joi.string().required(),
  calf_id: Joi.string().required(),
  gender: Joi.string().valid('Male', 'Female').required(),
  notes: Joi.string().optional()
});

const milkingHistorySchema = Joi.object({
  date: Joi.string().required(),
  milk_yield: Joi.number().min(0).required(),
  quality: Joi.string().valid('Grade A', 'Grade B', 'Grade C').required(),
  notes: Joi.string().optional()
});

const timelineEventSchema = Joi.object({
  date: Joi.string().required(),
  type: Joi.string().valid('insemination', 'pregnancy_test', 'delivery', 'medical').required(),
  description: Joi.string().required()
});

// Main cow validation schema
export const cowValidationSchema = Joi.object({
  cow_id: Joi.string().required(),
  breed: Joi.string().required(),
  purchased_from: Joi.string().required(),
  first_delivery_date: Joi.string().optional(),
  last_checkup: Joi.string().optional(),
  health_status: Joi.string().required(),
  last_insemination_date: Joi.string().optional(),
  milk_yield: Joi.string().optional(),
  age: Joi.number().min(0).required(),
  status: Joi.string().valid('Active', 'Inactive', 'Dry').required(),
  milking_status: Joi.string().valid('Active', 'Dry').optional(),
  last_test_result: Joi.string().valid('Positive', 'Negative').optional(),
  next_delivery_date: Joi.string().optional(),
  insemination_records: Joi.array().items(inseminationRecordSchema).optional(),
  medical_tests: Joi.array().items(medicalTestSchema).optional(),
  deliveries: Joi.array().items(deliverySchema).optional(),
  milking_history: Joi.array().items(milkingHistorySchema).optional(),
  timeline: Joi.array().items(timelineEventSchema).optional()
});

// Update validation schema (all fields optional except cow_id)
export const cowUpdateValidationSchema = Joi.object({
  cow_id: Joi.string().required(),
  breed: Joi.string().optional(),
  purchased_from: Joi.string().optional(),
  first_delivery_date: Joi.string().optional(),
  last_checkup: Joi.string().optional(),
  health_status: Joi.string().optional(),
  last_insemination_date: Joi.string().optional(),
  milk_yield: Joi.string().optional(),
  age: Joi.number().min(0).optional(),
  status: Joi.string().valid('Active', 'Inactive', 'Dry').optional(),
  milking_status: Joi.string().valid('Active', 'Dry').optional(),
  last_test_result: Joi.string().valid('Positive', 'Negative').optional(),
  next_delivery_date: Joi.string().optional(),
  insemination_records: Joi.array().items(inseminationRecordSchema).optional(),
  medical_tests: Joi.array().items(medicalTestSchema).optional(),
  deliveries: Joi.array().items(deliverySchema).optional(),
  milking_history: Joi.array().items(milkingHistorySchema).optional(),
  timeline: Joi.array().items(timelineEventSchema).optional()
}).min(1); // At least one field must be provided for updates