import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import DetailsCard from "@/components/DetailsCard";
import { getCowById } from "@/lib/api";
import { Cow } from "@/data/sampleCows";

const SearchPage = () => {
  const [cow, setCow] = useState<Cow | null | undefined>(undefined);
  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 py-8 space-y-6">
        <h1 className="text-2xl font-bold">Search</h1>
        <SearchBar
          onSearch={async (id) => {
            const res = await getCowById(id);
            setCow(res);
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
