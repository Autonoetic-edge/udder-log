import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
import type { Cow } from "@/data/sampleCows";

interface DashboardChartsProps {
  cows: Cow[];
}

function toNumber(val?: string) {
  if (!val) return NaN;
  const n = parseFloat(String(val).replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : NaN;
}

const DashboardCharts = ({ cows }: DashboardChartsProps) => {
  const { totalCows, avgMilkYield, uniqueBreeds } = useMemo(() => {
    const nums = cows.map((c) => toNumber(c.milk_yield)).filter((n) => !Number.isNaN(n));
    const sum = nums.reduce((a, b) => a + b, 0);
    return {
      totalCows: cows.length,
      avgMilkYield: nums.length ? sum / nums.length : 0,
      uniqueBreeds: new Set(cows.map((c) => c.breed ?? "Unknown")).size,
    };
  }, [cows]);

  const milkByBreed = useMemo(() => {
    const map = new Map<string, { sum: number; count: number }>();
    cows.forEach((c) => {
      const breed = c.breed ?? "Unknown";
      const n = toNumber(c.milk_yield);
      if (Number.isNaN(n)) return;
      const entry = map.get(breed) ?? { sum: 0, count: 0 };
      entry.sum += n;
      entry.count += 1;
      map.set(breed, entry);
    });
    return Array.from(map.entries()).map(([breed, { sum, count }]) => ({
      breed,
      value: count ? Number((sum / count).toFixed(1)) : 0,
    }));
  }, [cows]);

  const statusCounts = useMemo(() => {
    const map = new Map<string, number>();
    cows.forEach((c) => {
      const status = c.health_status ?? "Unknown";
      map.set(status, (map.get(status) ?? 0) + 1);
    });
    return Array.from(map.entries()).map(([status, count]) => ({ status, count }));
  }, [cows]);

  return (
    <section aria-label="Dashboard insights" className="space-y-6">
      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Total Cows</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tracking-tight">{totalCows}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Avg. Milk Yield (L/day)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tracking-tight">{avgMilkYield.toFixed(1)}</div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Breeds Tracked</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-semibold tracking-tight">{uniqueBreeds}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Average Milk Yield by Breed</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: "Avg Milk Yield (L/day)",
                  color: "hsl(var(--primary))",
                },
              }}
              className="h-[280px] w-full"
            >
              <BarChart data={milkByBreed}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="breed" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="value" radius={6} fill="var(--color-value)" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Health Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                count: {
                  label: "Count",
                  color: "hsl(var(--secondary))",
                },
              }}
              className="h-[280px] w-full"
            >
              <BarChart data={statusCounts}>
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis dataKey="status" tickLine={false} axisLine={false} tickMargin={8} />
                <YAxis tickLine={false} axisLine={false} tickMargin={8} allowDecimals={false} />
                <ChartTooltip content={<ChartTooltipContent />} />
                <Bar dataKey="count" radius={6} fill="var(--color-count)" />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default DashboardCharts;
