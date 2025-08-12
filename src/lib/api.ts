import { sampleCows, type Cow } from "@/data/sampleCows";

// Placeholder webhook URLs to be replaced with actual n8n endpoints
const BASE_URL = "https://example.com";

export async function getAllCows(): Promise<Cow[]> {
  try {
    const res = await fetch(`${BASE_URL}/get-all-cows`);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    if (Array.isArray(data) && data.length) return data as Cow[];
    return sampleCows;
  } catch (e) {
    return sampleCows;
  }
}

export async function getCowById(cow_id: string): Promise<Cow | null> {
  try {
    const res = await fetch(`${BASE_URL}/get-cow-by-id?cow_id=${encodeURIComponent(cow_id)}`);
    if (!res.ok) throw new Error("Failed to fetch");
    const data = await res.json();
    if (data && data.cow_id) return data as Cow;

    // If API returns array, try to match
    if (Array.isArray(data)) {
      const found = (data as Cow[]).find((c) => c.cow_id === cow_id);
      return found ?? null;
    }

    // Fallback to local sample
    return sampleCows.find((c) => c.cow_id === cow_id) ?? null;
  } catch (e) {
    return sampleCows.find((c) => c.cow_id === cow_id) ?? null;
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
  } catch (e: any) {
    return { success: false, message: e?.message ?? "Failed" };
  }
}
