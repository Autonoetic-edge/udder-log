import { Cow } from "@/data/sampleCows";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const Field = ({ label, value }: { label: string; value?: string }) => (
  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 py-2">
    <div className="font-medium text-sm text-muted-foreground">{label}</div>
    <div className="sm:col-span-2 font-medium">{value || "-"}</div>
  </div>
);

const DetailsCard = ({ cow }: { cow: Cow }) => {
  const navigate = useNavigate();
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-xl">Cow #{cow.cow_id}</CardTitle>
        <CardDescription>Complete record overview</CardDescription>
      </CardHeader>
      <CardContent>
        <section className="space-y-1">
          <Field label="Breed" value={cow.breed} />
          <Field label="Purchased From" value={cow.purchased_from} />
          <Field label="First Delivery Date" value={cow.first_delivery_date} />
          <Field label="Last Checkup Date" value={cow.last_checkup} />
          <Field label="Health Status" value={cow.health_status} />
          <Field label="Last Insemination Date" value={cow.last_insemination_date} />
          <Field label="Milk Yield (L/day)" value={cow.milk_yield} />
          <Field label="Notes" value={cow.notes} />
        </section>
        <div className="mt-6 flex gap-2">
          <Button variant="secondary" onClick={() => navigate("/")}>Back to Dashboard</Button>
          <Button onClick={() => navigate(`/form?cow_id=${cow.cow_id}`)}>Edit Cow</Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default DetailsCard;
