import { Cow } from "@/data/sampleCows";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";

type Props = {
  cows: Cow[];
  onView: (cow: Cow) => void;
};

const DashboardTable = ({ cows, onView }: Props) => {
  return (
    <div className="rounded-lg border bg-card">
      <div className="max-h-[60vh] overflow-auto">
        <Table>
          <TableHeader className="sticky top-0 bg-background/80 backdrop-blur">
            <TableRow>
              <TableHead>Cow ID</TableHead>
              <TableHead>Breed</TableHead>
              <TableHead>Purchased From</TableHead>
              <TableHead>First Delivery</TableHead>
              <TableHead>Last Checkup</TableHead>
              <TableHead>Milk Yield (L/day)</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {cows.map((cow) => (
              <TableRow key={cow.cow_id} className="hover:bg-accent/60">
                <TableCell className="font-medium">{cow.cow_id}</TableCell>
                <TableCell>{cow.breed ?? "-"}</TableCell>
                <TableCell>{cow.purchased_from ?? "-"}</TableCell>
                <TableCell>{cow.first_delivery_date ?? "-"}</TableCell>
                <TableCell>{cow.last_checkup ?? "-"}</TableCell>
                <TableCell>{cow.milk_yield ?? "-"}</TableCell>
                <TableCell className="text-right">
                  <Button variant="secondary" size="sm" onClick={() => onView(cow)}>
                    View Details
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};

export default DashboardTable;
