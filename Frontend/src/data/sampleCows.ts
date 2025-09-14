export type InseminationRecord = {
  date: string;
  technician: string;
  result: "Successful" | "Failed";
  notes?: string;
};

export type MedicalTest = {
  date: string;
  test_type: string;
  result: "Positive" | "Negative";
  notes?: string;
};

export type Delivery = {
  date: string;
  calf_id: string;
  gender: "Male" | "Female";
  notes?: string;
};

export type MilkingRecord = {
  date: string;
  milk_yield: number;
  quality: "Grade A" | "Grade B" | "Grade C";
  notes?: string;
};

export type TimelineEvent = {
  date: string;
  type: "insemination" | "pregnancy_test" | "delivery" | "medical";
  description: string;
};

export type Cow = {
  cow_id: string;
  breed?: string;
  purchased_from?: string;
  first_delivery_date?: string;
  last_checkup?: string;
  health_status?: string;
  last_insemination_date?: string;
  milk_yield?: string;
  notes?: string;
  age?: number;
  status?: "Active" | "Dry" | "Pregnant";
  milking_status?: "Active" | "Dry";
  last_test_result?: "Positive" | "Negative";
  next_delivery_date?: string;
  insemination_records?: InseminationRecord[];
  medical_tests?: MedicalTest[];
  deliveries?: Delivery[];
  milking_history?: MilkingRecord[];
  timeline?: TimelineEvent[];
};

// export const sampleCows: Cow[] = [
//   {
//     cow_id: "1",
//     breed: "Holstein",
//     purchased_from: "Green Pastures Farm",
//     first_delivery_date: "2023-03-22",
//     last_checkup: "2023-08-20",
//     health_status: "Healthy",
//     last_insemination_date: "2023-12-22",
//     milk_yield: "12",
//     age: 4,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Negative",
//     next_delivery_date: "2024-09-20",
//     insemination_records: [
//       {
//         date: "2023-04-01",
//         technician: "Dr. Smith",
//         result: "Successful",
//         notes: "First insemination",
//       },
//       {
//         date: "2022-04-05",
//         technician: "Dr. Jones",
//         result: "Failed",
//         notes: "Second insemination",
//       },
//       {
//         date: "2021-04-10",
//         technician: "Dr. Smith",
//         result: "Successful",
//         notes: "First insemination",
//       },
//     ],
//     medical_tests: [
//       {
//         date: "2023-05-10",
//         test_type: "Brucellosis",
//         result: "Negative",
//         notes: "Annual test",
//       },
//       {
//         date: "2022-05-15",
//         test_type: "Mastitis",
//         result: "Positive",
//         notes: "Treatment administered",
//       },
//     ],
//     deliveries: [
//       {
//         date: "2023-03-15",
//         calf_id: "C7800",
//         gender: "Female",
//         notes: "Healthy calf",
//       },
//       {
//         date: "2022-03-20",
//         calf_id: "C4521",
//         gender: "Male",
//         notes: "Normal delivery",
//       },
//     ],
//     milking_history: [
//       {
//         date: "2023-06-01",
//         milk_yield: 25,
//         quality: "Grade A",
//         notes: "Good yield",
//       },
//       {
//         date: "2023-05-01",
//         milk_yield: 22,
//         quality: "Grade B",
//         notes: "Average yield",
//       },
//       {
//         date: "2023-04-01",
//         milk_yield: 20,
//         quality: "Grade C",
//         notes: "Below average yield",
//       },
//     ],
//     timeline: [
//       { date: "2023-02-01", type: "insemination", description: "Insemination" },
//       {
//         date: "2023-03-01",
//         type: "pregnancy_test",
//         description: "Pregnancy Test",
//       },
//       { date: "2023-11-01", type: "delivery", description: "Delivery" },
//     ],
//   },
//   {
//     cow_id: "2",
//     breed: "Holstein",
//     purchased_from: "Kidari Park",
//     first_delivery_date: "2023-07-29",
//     last_checkup: "2025-02-14",
//     health_status: "Healthy",
//     last_insemination_date: "2024-07-03",
//     milk_yield: "14",
//     age: 3,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Positive",
//     next_delivery_date: "2024-05-20",
//     insemination_records: [
//       {
//         date: "2023-08-15",
//         technician: "Dr. Smith",
//         result: "Successful",
//         notes: "First insemination",
//       },
//     ],
//     medical_tests: [
//       {
//         date: "2023-06-01",
//         test_type: "Brucellosis",
//         result: "Negative",
//         notes: "Annual test",
//       },
//     ],
//     deliveries: [
//       {
//         date: "2023-07-29",
//         calf_id: "C7801",
//         gender: "Male",
//         notes: "Healthy calf",
//       },
//     ],
//     milking_history: [
//       {
//         date: "2023-08-01",
//         milk_yield: 28,
//         quality: "Grade A",
//         notes: "Excellent yield",
//       },
//     ],
//     timeline: [
//       { date: "2023-06-03", type: "insemination", description: "Insemination" },
//       {
//         date: "2023-07-01",
//         type: "pregnancy_test",
//         description: "Pregnancy Test",
//       },
//       { date: "2023-07-29", type: "delivery", description: "Delivery" },
//     ],
//   },
//   {
//     cow_id: "123",
//     breed: "Holstein",
//     purchased_from: "Green Pastures Farm",
//     first_delivery_date: "2022-03-15",
//     last_checkup: "2023-05-10",
//     health_status: "Active",
//     last_insemination_date: "2023-06-15",
//     milk_yield: "65",
//     age: 4,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Positive",
//     next_delivery_date: "2024-03-20",
//     insemination_records: [
//       {
//         date: "2023-04-01",
//         technician: "Dr. Smith",
//         result: "Successful",
//         notes: "First insemination",
//       },
//       {
//         date: "2022-04-05",
//         technician: "Dr. Jones",
//         result: "Failed",
//         notes: "Second insemination",
//       },
//       {
//         date: "2021-04-10",
//         technician: "Dr. Smith",
//         result: "Successful",
//         notes: "First insemination",
//       },
//     ],
//     medical_tests: [
//       {
//         date: "2022-05-10",
//         test_type: "Brucellosis",
//         result: "Negative",
//         notes: "Annual test",
//       },
//       {
//         date: "2022-05-15",
//         test_type: "Mastitis",
//         result: "Positive",
//         notes: "Treatment administered",
//       },
//     ],
//     deliveries: [
//       {
//         date: "2023-03-15",
//         calf_id: "C7800",
//         gender: "Female",
//         notes: "Healthy calf",
//       },
//       {
//         date: "2023-03-20",
//         calf_id: "C4521",
//         gender: "Male",
//         notes: "Normal delivery",
//       },
//     ],
//     milking_history: [
//       {
//         date: "2023-06-01",
//         milk_yield: 25,
//         quality: "Grade A",
//         notes: "Good yield",
//       },
//       {
//         date: "2023-05-01",
//         milk_yield: 22,
//         quality: "Grade B",
//         notes: "Average yield",
//       },
//       {
//         date: "2023-04-01",
//         milk_yield: 20,
//         quality: "Grade C",
//         notes: "Below average yield",
//       },
//     ],
//     timeline: [
//       { date: "2023-02-01", type: "insemination", description: "Insemination" },
//       {
//         date: "2023-03-01",
//         type: "pregnancy_test",
//         description: "Pregnancy Test",
//       },
//       { date: "2023-11-01", type: "delivery", description: "Delivery" },
//     ],
//   },
//   {
//     cow_id: "456",
//     breed: "Jersey",
//     purchased_from: "TN",
//     first_delivery_date: "2024-06-05",
//     last_checkup: "2024-12-30",
//     health_status: "Recovered from fever",
//     last_insemination_date: "2024-09-19",
//     milk_yield: "10",
//     age: 2,
//     status: "Dry",
//     milking_status: "Dry",
//     last_test_result: "Negative",
//     next_delivery_date: "2024-06-10",
//   },
//   {
//     cow_id: "789",
//     breed: "Brown Swiss",
//     purchased_from: "TN",
//     first_delivery_date: "2024-01-01",
//     last_checkup: "2024-09-04",
//     health_status: "Healthy",
//     last_insemination_date: "2024-04-20",
//     milk_yield: "11",
//     age: 3,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Positive",
//     next_delivery_date: "2024-04-28",
//   },
//   {
//     cow_id: "101",
//     breed: "Holstein",
//     purchased_from: "TN",
//     first_delivery_date: "2024-05-17",
//     last_checkup: "2025-02-13",
//     health_status: "Healthy",
//     last_insemination_date: "2024-07-05",
//     milk_yield: "13",
//     age: 2,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Negative",
//     next_delivery_date: "2024-07-12",
//   },
//   {
//     cow_id: "112",
//     breed: "Jersey",
//     purchased_from: "Local",
//     first_delivery_date: "2023-11-02",
//     last_checkup: "2024-10-18",
//     health_status: "Pregnant",
//     last_insemination_date: "2024-03-14",
//     milk_yield: "9",
//     age: 4,
//     status: "Active",
//     milking_status: "Dry",
//     last_test_result: "Positive",
//     next_delivery_date: "2024-03-25",
//   },
//   {
//     cow_id: "131",
//     breed: "Brown Swiss",
//     purchased_from: "Local",
//     first_delivery_date: "2024-02-10",
//     last_checkup: "2025-01-11",
//     health_status: "Healthy",
//     last_insemination_date: "2024-08-09",
//     milk_yield: "12",
//     age: 3,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Negative",
//     next_delivery_date: "2024-08-27",
//   },
//   {
//     cow_id: "141",
//     breed: "Holstein",
//     purchased_from: "Tamil Nadu",
//     first_delivery_date: "2023-09-23",
//     last_checkup: "2024-12-01",
//     health_status: "Sick",
//     last_insemination_date: "2024-05-05",
//     milk_yield: "8",
//     age: 5,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Positive",
//     next_delivery_date: "2024-04-09",
//   },
//   {
//     cow_id: "151",
//     breed: "Jersey",
//     purchased_from: "TN",
//     first_delivery_date: "2024-04-14",
//     last_checkup: "2024-11-20",
//     health_status: "Healthy",
//     last_insemination_date: "2024-10-10",
//     milk_yield: "11",
//     age: 2,
//     status: "Active",
//     milking_status: "Dry",
//     last_test_result: "Negative",
//     next_delivery_date: "2024-09-18",
//   },
//   {
//     cow_id: "161",
//     breed: "Brown Swiss",
//     purchased_from: "Kidari Park",
//     first_delivery_date: "2023-12-05",
//     last_checkup: "2024-08-22",
//     health_status: "Healthy",
//     last_insemination_date: "2024-06-02",
//     milk_yield: "13",
//     age: 4,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Negative",
//     next_delivery_date: "2024-01-05",
//   },
//   {
//     cow_id: "171",
//     breed: "Holstein",
//     purchased_from: "Green Pastures Farm",
//     first_delivery_date: "2023-01-15",
//     last_checkup: "2024-10-22",
//     health_status: "Healthy",
//     last_insemination_date: "2023-01-15",
//     milk_yield: "15",
//     age: 5,
//     status: "Active",
//     milking_status: "Active",
//     last_test_result: "Negative",
//     next_delivery_date: "2023-10-22",
//   },
// ];
