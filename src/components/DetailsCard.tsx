import { Cow } from "@/data/sampleCows";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useNavigate } from "react-router-dom";
import CowProfile from "./CowProfile";
import Timeline from "./Timeline";

const DetailsCard = ({ cow }: { cow: Cow }) => {
  const navigate = useNavigate();
  
  return (
    <div className="space-y-6">
      <CowProfile cow={cow} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Timeline events={cow.timeline || []} />
        </div>
        
        <div className="lg:col-span-2">
          <Tabs defaultValue="inseminations" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="inseminations">Inseminations</TabsTrigger>
              <TabsTrigger value="medical">Medical Tests</TabsTrigger>
              <TabsTrigger value="deliveries">Deliveries</TabsTrigger>
              <TabsTrigger value="milking">Milking History</TabsTrigger>
            </TabsList>
            
            <TabsContent value="inseminations" className="mt-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Insemination Records</h3>
                  <div className="rounded-lg border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Technician</TableHead>
                          <TableHead>Result</TableHead>
                          <TableHead>Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cow.insemination_records?.map((record, index) => (
                          <TableRow key={index}>
                            <TableCell>{record.date}</TableCell>
                            <TableCell>{record.technician}</TableCell>
                            <TableCell>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                record.result === 'Successful' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {record.result}
                              </span>
                            </TableCell>
                            <TableCell>{record.notes}</TableCell>
                          </TableRow>
                        )) || (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                              No insemination records available
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="medical" className="mt-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Medical Tests</h3>
                  <div className="rounded-lg border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Test Type</TableHead>
                          <TableHead>Result</TableHead>
                          <TableHead>Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cow.medical_tests?.map((test, index) => (
                          <TableRow key={index}>
                            <TableCell>{test.date}</TableCell>
                            <TableCell>{test.test_type}</TableCell>
                            <TableCell>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                test.result === 'Negative' 
                                  ? 'bg-green-100 text-green-800' 
                                  : 'bg-yellow-100 text-yellow-800'
                              }`}>
                                {test.result}
                              </span>
                            </TableCell>
                            <TableCell>{test.notes}</TableCell>
                          </TableRow>
                        )) || (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                              No medical test records available
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="deliveries" className="mt-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Deliveries</h3>
                  <div className="rounded-lg border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Calf ID</TableHead>
                          <TableHead>Gender</TableHead>
                          <TableHead>Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cow.deliveries?.map((delivery, index) => (
                          <TableRow key={index}>
                            <TableCell>{delivery.date}</TableCell>
                            <TableCell>{delivery.calf_id}</TableCell>
                            <TableCell>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                delivery.gender === 'Female' 
                                  ? 'bg-pink-100 text-pink-800' 
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {delivery.gender}
                              </span>
                            </TableCell>
                            <TableCell>{delivery.notes}</TableCell>
                          </TableRow>
                        )) || (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                              No delivery records available
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            
            <TabsContent value="milking" className="mt-4">
              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Milking History</h3>
                  <div className="rounded-lg border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Date</TableHead>
                          <TableHead>Milk Yield (liters)</TableHead>
                          <TableHead>Quality</TableHead>
                          <TableHead>Notes</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {cow.milking_history?.map((record, index) => (
                          <TableRow key={index}>
                            <TableCell>{record.date}</TableCell>
                            <TableCell>{record.milk_yield}</TableCell>
                            <TableCell>
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                record.quality === 'Grade A' 
                                  ? 'bg-green-100 text-green-800' 
                                  : record.quality === 'Grade B'
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {record.quality}
                              </span>
                            </TableCell>
                            <TableCell>{record.notes}</TableCell>
                          </TableRow>
                        )) || (
                          <TableRow>
                            <TableCell colSpan={4} className="text-center text-muted-foreground py-4">
                              No milking history available
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
      
      <div className="flex gap-2">
        <Button variant="secondary" onClick={() => navigate("/")}>Back to Dashboard</Button>
        <Button onClick={() => navigate(`/form?cow_id=${cow.cow_id}`)}>Edit Cow</Button>
      </div>
    </div>
  );
};

export default DetailsCard;
