import { useEffect, useState } from "react";

import DashboardTable from "@/components/DashboardTable";
import DetailsCard from "@/components/DetailsCard";
import SearchBar from "@/components/SearchBar";
import { getAllCows } from "@/lib/api";
import { Cow, sampleCows } from "@/data/sampleCows";
import DashboardCharts from "@/components/DashboardCharts";

const Index = () => {
  const [cows, setCows] = useState<Cow[]>(sampleCows);
  const [selected, setSelected] = useState<Cow | null>(null);

  useEffect(() => {
    getAllCows().then(setCows);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 py-8 space-y-8">
        <section>
          <h1 className="text-3xl font-bold tracking-tight">Dairy Cow Records Dashboard</h1>
          <p className="text-muted-foreground">Manage, search, and update your herd efficiently.</p>
        </section>

        <section className="flex items-center justify-between gap-4 flex-wrap">
          <SearchBar onSearch={(id) => {
            const found = cows.find((c) => c.cow_id === id);
            setSelected(found ?? null);
          }} />
        </section>

        <section>
          <DashboardCharts cows={cows} />
        </section>

        {selected && (
          <section>
            <DetailsCard cow={selected} />
          </section>
        )}

        <section>
          <DashboardTable cows={cows} onView={(cow) => setSelected(cow)} />
        </section>
      </main>
    </div>
  );
};

export default Index;
