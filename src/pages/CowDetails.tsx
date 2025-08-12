import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import DetailsCard from "@/components/DetailsCard";
import { getCowById } from "@/lib/api";
import { Cow } from "@/data/sampleCows";

const CowDetails = () => {
  const { id } = useParams();
  const [cow, setCow] = useState<Cow | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      getCowById(id).then(setCow);
    }
  }, [id]);

  return (
    <div className="min-h-screen flex flex-col">
      <main className="container mx-auto flex-1 py-8 space-y-6">
        <h1 className="text-2xl font-bold">Cow Details</h1>
        {!cow ? (
          <div>No cow found</div>
        ) : (
          <DetailsCard cow={cow} />
        )}
        <button onClick={() => navigate(-1)} className="underline text-sm self-start">Back</button>
      </main>
    </div>
  );
};

export default CowDetails;
