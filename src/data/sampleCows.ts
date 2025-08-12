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
};

export const sampleCows: Cow[] = [
  { cow_id: "1", breed: "HF", purchased_from: "Tamil Nadu", first_delivery_date: "2023-03-22", last_checkup: "2023-08-20", health_status: "No issues", last_insemination_date: "2023-12-22", milk_yield: "12" },
  { cow_id: "2", breed: "HF", purchased_from: "Kidari Park", first_delivery_date: "2023-07-29", last_checkup: "2025-02-14", health_status: "Healthy", last_insemination_date: "2024-07-03", milk_yield: "14" },
  { cow_id: "3", breed: "HF", purchased_from: "TN", first_delivery_date: "2024-06-05", last_checkup: "2024-12-30", health_status: "Recovered from fever", last_insemination_date: "2024-09-19", milk_yield: "10" },
  { cow_id: "4", breed: "HF", purchased_from: "TN", first_delivery_date: "2024-01-01", last_checkup: "2024-09-04", health_status: "Healthy", last_insemination_date: "2024-04-20", milk_yield: "11" },
  { cow_id: "5", breed: "HF", purchased_from: "TN", first_delivery_date: "2024-05-17", last_checkup: "2025-02-13", health_status: "Healthy", last_insemination_date: "2024-07-05", milk_yield: "13" },
  { cow_id: "6", breed: "JSY", purchased_from: "Local", first_delivery_date: "2023-11-02", last_checkup: "2024-10-18", health_status: "Pregnant", last_insemination_date: "2024-03-14", milk_yield: "9" },
  { cow_id: "7", breed: "HF", purchased_from: "Local", first_delivery_date: "2024-02-10", last_checkup: "2025-01-11", health_status: "Healthy", last_insemination_date: "2024-08-09", milk_yield: "12" },
  { cow_id: "8", breed: "JSY", purchased_from: "Tamil Nadu", first_delivery_date: "2023-09-23", last_checkup: "2024-12-01", health_status: "Sick", last_insemination_date: "2024-05-05", milk_yield: "8" },
  { cow_id: "9", breed: "HF", purchased_from: "TN", first_delivery_date: "2024-04-14", last_checkup: "2024-11-20", health_status: "Healthy", last_insemination_date: "2024-10-10", milk_yield: "11" },
  { cow_id: "10", breed: "HF", purchased_from: "Kidari Park", first_delivery_date: "2023-12-05", last_checkup: "2024-08-22", health_status: "Healthy", last_insemination_date: "2024-06-02", milk_yield: "13" }
];
