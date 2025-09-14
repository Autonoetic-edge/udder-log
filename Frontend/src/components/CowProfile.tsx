import { Cow } from "@/data/sampleCows";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CowProfileProps {
  cow: Cow;
}

const CowProfile = ({ cow }: CowProfileProps) => {
  return (
    <Card>
      <CardHeader className="pb-4">
        <div className="flex items-start gap-4">
          <div className="w-32 h-32 bg-gradient-to-br from-green-100 to-green-200 rounded-lg flex items-center justify-center">
            <div className="text-4xl">🐄</div>
          </div>
          <div className="flex-1 space-y-2">
            <CardTitle className="text-2xl">Cow ID: {cow.cow_id}</CardTitle>
            <div className="flex flex-wrap gap-2 text-sm text-muted-foreground">
              <span><strong>Breed:</strong> {cow.breed}</span>
              <span>•</span>
              <span><strong>Health Status:</strong> 
                <Badge variant={cow.health_status === 'Healthy' ? 'default' : 'destructive'} className="ml-1">
                  {cow.health_status || 'Unknown'}
                </Badge>
              </span>
            </div>
            <div className="text-sm text-muted-foreground">
              <span><strong>Last Delivery:</strong> {cow.first_delivery_date || 'N/A'}</span>
              <span className="ml-4"><strong>Last Checkup:</strong> {cow.last_checkup || 'N/A'}</span>
              <span className="ml-4"><strong>Milk Yield:</strong> {cow.milk_yield ? `${cow.milk_yield}L/day` : 'N/A'}</span>
            </div>
          </div>
        </div>
      </CardHeader>
    </Card>
  );
};

export default CowProfile;