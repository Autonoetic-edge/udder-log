import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import DetailsCard from "@/components/DetailsCard";
import type { Cow } from "@/data/sampleCows";
import { API_CONFIG, fetchApi } from '@/lib/config';

const SearchPage = () => {
  const [cow, setCow] = useState<Cow | null | undefined>(undefined);
  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 py-8 space-y-6">
        <h1 className="text-2xl font-bold">Search</h1>
        <SearchBar
          onSearch={async (id) => {
            try {
              const response = await fetchApi<Cow>(
                `${API_CONFIG.endpoints.GET_COW_BY_ID}?cow_id=${encodeURIComponent(id)}`
              );
              setCow(response.success && response.data ? response.data : null);
            } catch (error) {
              console.error('Error fetching cow:', error);
              setCow(null);
            }
          }}
        />
        {cow === null ? (
          <p className="text-muted-foreground">No cow found</p>
        ) : cow ? (
          <DetailsCard cow={cow} />
        ) : null}
      </main>
    </div>
  );
};

export default SearchPage;
