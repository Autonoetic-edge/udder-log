import { useEffect, useState } from "react";
import { Cow, sampleCows } from "@/data/sampleCows";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { getAllCows } from "@/lib/api";

const EnhancedDashboard = () => {
  const [cows, setCows] = useState<Cow[]>(sampleCows);

  useEffect(() => {
    getAllCows().then(setCows);
  }, []);

  const totalCows = cows.length;
  const cowsByBreed = cows.reduce((acc, cow) => {
    acc[cow.breed || 'Unknown'] = (acc[cow.breed || 'Unknown'] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const inseminationsLast30Days = cows.filter(cow => {
    if (!cow.last_insemination_date) return false;
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    return new Date(cow.last_insemination_date) >= thirtyDaysAgo;
  }).length;

  const medicalTestResults = cows.reduce((acc, cow) => {
    const result = cow.last_test_result || 'Unknown';
    acc[result] = (acc[result] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <div className="space-y-6">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Dairy Farm Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold">{totalCows}</div>
              <div className="text-sm text-muted-foreground">Total • 10%</div>
              <div className="space-y-1 mt-4">
                {Object.entries(cowsByBreed).map(([breed, count]) => (
                  <div key={breed} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{breed}</span>
                    <span>{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Insemination Timeline</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold">{inseminationsLast30Days}</div>
              <div className="text-sm text-muted-foreground">Last 30 Months • 5%</div>
              <div className="mt-4 space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Jan</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Feb</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted-foreground">Mar</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Medical Test Results</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold">{totalCows}</div>
              <div className="text-sm text-muted-foreground">Last 6 Months • 2%</div>
              <div className="mt-4 space-y-1">
                {Object.entries(medicalTestResults).map(([result, count]) => (
                  <div key={result} className="flex justify-between text-xs">
                    <span className="text-muted-foreground">{result}</span>
                    <span>{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Production Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold">
                {Math.round(cows.reduce((sum, cow) => sum + parseFloat(cow.milk_yield || '0'), 0))}L
              </div>
              <div className="text-sm text-muted-foreground">Daily Milk Yield</div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Herd Management Table */}
      <Card>
        <CardHeader>
          <CardTitle>Herd Management</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Cow ID</TableHead>
                  <TableHead>Breed</TableHead>
                  <TableHead>Last Insemination Date</TableHead>
                  <TableHead>Last Test Result</TableHead>
                  <TableHead>Milking Status</TableHead>
                  <TableHead>Next Delivery Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {cows.slice(0, 10).map((cow) => (
                  <TableRow key={cow.cow_id}>
                    <TableCell className="font-medium">Cow {cow.cow_id}</TableCell>
                    <TableCell>{cow.breed}</TableCell>
                    <TableCell>{cow.last_insemination_date}</TableCell>
                    <TableCell>
                      <Badge variant={cow.last_test_result === 'Positive' ? 'default' : 'secondary'}>
                        {cow.last_test_result}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={cow.milking_status === 'Active' ? 'default' : 'secondary'}>
                        {cow.milking_status}
                      </Badge>
                    </TableCell>
                    <TableCell>{cow.next_delivery_date}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EnhancedDashboard;