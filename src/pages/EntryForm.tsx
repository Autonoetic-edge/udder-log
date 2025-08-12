import DataEntryForm from "@/components/DataEntryForm";

const EntryForm = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 py-8 space-y-6">
        <h1 className="text-2xl font-bold">Add / Update Cow</h1>
        <DataEntryForm />
      </main>
    </div>
  );
};

export default EntryForm;
