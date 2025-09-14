import { Suspense } from "react";
import EnhancedDashboard from "@/components/EnhancedDashboard";
import { Card, CardContent } from "@/components/ui/card";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 py-8 space-y-8">
        <section>
          <h1 className="text-3xl font-bold tracking-tight">Dairy Cow Records Dashboard</h1>
          <p className="text-muted-foreground">Manage, search, and update your herd efficiently.</p>
        </section>

        <Suspense fallback={
          <Card>
            <CardContent className="p-8 text-center">
              <div className="animate-pulse">Loading dashboard...</div>
            </CardContent>
          </Card>
        }>
          <EnhancedDashboard />
        </Suspense>
      </main>
    </div>
  );
};

export default Index;
