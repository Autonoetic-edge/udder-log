// Define the Cow type here instead of importing from sampleCows
export type Cow = {
  cow_id: string;
  breed?: string;
  purchased_from?: string;
  first_delivery_date?: string;
  last_checkup?: string;
  health_status?: "Healthy" | "Sick" | "Pregnant" | "Other";
  last_insemination_date?: string;
  milk_yield?: string;
  notes?: string;
  last_test_result?: string;
};

// API endpoint configuration
const BASE_URL = "http://localhost:5000/api";

export async function getAllCows(): Promise<Cow[]> {
  try {
    const res = await fetch(`${BASE_URL}/get-all-cows`);
    if (!res.ok) throw new Error("Failed to fetch cows");
    const data = await res.json();
    if (data.success && Array.isArray(data.data)) {
      return data.data;
    }
    throw new Error("Invalid data format received from server");
  } catch (e) {
    throw new Error(`Failed to fetch cows: ${e instanceof Error ? e.message : "Unknown error"}`);
  }
}

export async function getCowById(cow_id: string): Promise<Cow | null> {
  try {
    const res = await fetch(`${BASE_URL}/get-cow-by-id?cow_id=${encodeURIComponent(cow_id)}`);
    if (!res.ok) throw new Error("Failed to fetch cow");
    const data = await res.json();
    
    if (data.success && data.data) {
      return data.data as Cow;
    }

    return null;
  } catch (e) {
    throw new Error(`Failed to fetch cow: ${e instanceof Error ? e.message : "Unknown error"}`);
  }
}

export async function addOrUpdateCow(payload: Cow): Promise<{ success: boolean; message?: string }> {
  try {
    const res = await fetch(`${BASE_URL}/add-or-update-cow`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error("Request failed");
    const data = await res.json();
    return { success: true, message: data?.message ?? "Saved" };
  } catch (e: unknown) {
    let message = "Failed";
    if (typeof e === "object" && e && "message" in e) {
      message = (e as { message?: string }).message ?? "Failed";
    }
    return { success: false, message };
  }
}
