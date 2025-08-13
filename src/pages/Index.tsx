import EnhancedDashboard from "@/components/EnhancedDashboard";

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 py-8 space-y-8">
        <section>
          <h1 className="text-3xl font-bold tracking-tight">Dairy Cow Records Dashboard</h1>
          <p className="text-muted-foreground">Manage, search, and update your herd efficiently.</p>
        </section>

        <EnhancedDashboard />
      </main>
    </div>
  );
};

export default Index;
