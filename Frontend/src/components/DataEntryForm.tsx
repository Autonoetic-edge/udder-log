import { useEffect, useState } from "react";
import { useForm } from "react-hook-form"; 
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "react-router-dom";
import type { Cow } from "@/data/sampleCows";
import { API_CONFIG, fetchApi, type ApiResponse } from '@/lib/config';
import { InseminationRecord, MedicalTest, Delivery, TimelineEvent } from "@/types/cow";
import { DeleteIcon } from "@/components/ui/icons";

// Update the schema to include array fields
const schema = z.object({
  cow_id: z.string().min(1, "Cow ID is required"),
  breed: z.string().optional(),
  purchased_from: z.string().optional(),
  first_delivery_date: z.string().optional(),
  last_checkup: z.string().optional(),
  health_status: z.enum(["Healthy", "Sick", "Pregnant", "Other"]).optional(),
  last_insemination_date: z.string().optional(),
  milk_yield: z.string().optional(),
  notes: z.string().optional(),
  insemination_records: z.array(z.object({
    date: z.string(),
    technician: z.string(),
    result: z.string(),
    notes: z.string()
  })).optional(),
  medical_tests: z.array(z.object({
    date: z.string(),
    test_type: z.string(),
    result: z.string(),
    notes: z.string()
  })).optional(),
  deliveries: z.array(z.object({
    date: z.string(),
    calf_id: z.string(),
    gender: z.string(),
    notes: z.string()
  })).optional(),
  timeline: z.array(z.object({
    date: z.string(),
    type: z.string(),
    description: z.string()
  })).optional()
});

type FormValues = z.infer<typeof schema>;

const DataEntryForm = ({ defaultId }: { defaultId?: string }) => {
  const { toast } = useToast();
  const [params] = useSearchParams();
  const cowIdParam = params.get("cow_id");
  const [ids, setIds] = useState<string[]>([]);
  // Add state for array fields
  const [inseminationRecords, setInseminationRecords] = useState<InseminationRecord[]>([]);
  const [medicalTests, setMedicalTests] = useState<MedicalTest[]>([]);
  const [deliveries, setDeliveries] = useState<Delivery[]>([]);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>([]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { cow_id: defaultId },
  });

  useEffect(() => {
    // Fetch cow IDs from backend
    const fetchCows = async () => {
      try {
        const response = await fetchApi<Cow[]>(API_CONFIG.endpoints.GET_ALL_COWS);
        if (response.success && Array.isArray(response.data)) {
          const cows = response.data;
          setIds(cows.map(c => c.cow_id));

          if (defaultId) {
            const found = cows.find(c => c.cow_id === defaultId);
            if (found) {
              setValue("cow_id", found.cow_id);
              setValue("breed", found.breed ?? "");
              setValue("purchased_from", found.purchased_from ?? "");
              setValue("first_delivery_date", found.first_delivery_date ?? "");
              setValue("last_checkup", found.last_checkup ?? "");
              const validHealth = ["Healthy", "Sick", "Pregnant", "Other"];
              setValue(
                "health_status",
                validHealth.includes(found.health_status ?? "")
                  ? (found.health_status as "Healthy" | "Sick" | "Pregnant" | "Other")
                  : undefined
              );
              setValue("last_insemination_date", found.last_insemination_date ?? "");
              setValue("milk_yield", found.milk_yield ?? "");
              setValue("notes", found.notes ?? "");

              // Set array fields with proper type casting
              setInseminationRecords(found.insemination_records?.map(r => ({
                ...r,
                notes: r.notes || "" // Ensure notes is not undefined
              })) || []);
              
              setMedicalTests(found.medical_tests?.map(t => ({
                ...t,
                notes: t.notes || "" // Ensure notes is not undefined
              })) || []);
              
              setDeliveries(found.deliveries?.map(d => ({
                ...d,
                notes: d.notes || "" // Ensure notes is not undefined
              })) || []);
              
              setTimelineEvents(found.timeline || []);
            }
          }
        }
      } catch (error) {
        console.error('Failed to fetch cows:', error);
        toast({
          title: "Error",
          description: "Failed to load cow data",
        });
      }
    };

    fetchCows();
  }, [defaultId, setValue, toast]);

  const onSubmit = async (values: FormValues) => {
    try {
      const formattedValues = {
        ...values,
        // Convert empty strings to undefined
        breed: values.breed || undefined,
        purchased_from: values.purchased_from || undefined,
        // Format dates properly
        first_delivery_date: values.first_delivery_date ? new Date(values.first_delivery_date).toISOString() : undefined,
        last_checkup: values.last_checkup ? new Date(values.last_checkup).toISOString() : undefined,
        last_insemination_date: values.last_insemination_date ? new Date(values.last_insemination_date).toISOString() : undefined,
        // Convert milk_yield to number
        milk_yield: values.milk_yield ? parseFloat(values.milk_yield) : undefined,
        notes: values.notes || undefined,

        // Add array fields
        insemination_records: inseminationRecords,
        medical_tests: medicalTests,
        deliveries: deliveries,
        timeline: timelineEvents
      };

      console.log('Sending formatted data:', formattedValues); // Debug log

      const response = await fetchApi<Cow>(API_CONFIG.endpoints.ADD_OR_UPDATE_COW, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formattedValues),
      });
      
      if (!response.success) {
        throw new Error(response.message || 'Failed to save');
      }

      toast({
        title: "Success",
        description: response.message || "Record saved successfully",
      });
    } catch (error) {
      console.error('Submit error:', error);
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Unable to save record",
        variant: "destructive",
      });
    }
  };

  // Update the addInseminationRecord function
  const addInseminationRecord = () => {
    const newRecord: InseminationRecord = {
      date: new Date().toISOString().split('T')[0],
      technician: "",
      result: "",
      notes: "" // Provide a default value
    };
    setInseminationRecords(prev => [...prev, newRecord]);
  };

  // Add Medical Test
  const addMedicalTest = () => {
    const newTest: MedicalTest = {
      date: new Date().toISOString().split('T')[0],
      test_type: "",
      result: "",
      notes: "" // Provide a default value
    };
    setMedicalTests(prev => [...prev, newTest]);
  };

  // Add Delivery
  const addDelivery = () => {
    const newDelivery: Delivery = {
      date: new Date().toISOString().split('T')[0],
      calf_id: "",
      gender: "",
      notes: "" // Provide a default value
    };
    setDeliveries(prev => [...prev, newDelivery]);
  };

  // Add Timeline Event
  const addTimelineEvent = () => {
    setTimelineEvents([...timelineEvents, {
      date: new Date().toISOString().split('T')[0],
      type: "",
      description: ""
    }]);
  };

  // Update Insemination Record
  const updateInseminationRecord = (index: number, field: keyof InseminationRecord, value: string) => {
    const updated = [...inseminationRecords];
    updated[index] = { ...updated[index], [field]: value };
    setInseminationRecords(updated);
  };

  // Update Medical Test
  const updateMedicalTest = (index: number, field: keyof MedicalTest, value: string) => {
    const updated = [...medicalTests];
    updated[index] = { ...updated[index], [field]: value };
    setMedicalTests(updated);
  };

  // Update Delivery
  const updateDelivery = (index: number, field: keyof Delivery, value: string) => {
    const updated = [...deliveries];
    updated[index] = { ...updated[index], [field]: value };
    setDeliveries(updated);
  };

  // Update Timeline Event
  const updateTimelineEvent = (index: number, field: keyof TimelineEvent, value: string) => {
    const updated = [...timelineEvents];
    updated[index] = { ...updated[index], [field]: value };
    setTimelineEvents(updated);
  };

  // Add these new handler functions
  const deleteInseminationRecord = (index: number) => {
    setInseminationRecords(prev => prev.filter((_, i) => i !== index));
  };

  const deleteMedicalTest = (index: number) => {
    setMedicalTests(prev => prev.filter((_, i) => i !== index));
  };

  const deleteDelivery = (index: number) => {
    setDeliveries(prev => prev.filter((_, i) => i !== index));
  };

  const deleteTimelineEvent = (index: number) => {
    setTimelineEvents(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Entry</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <Label htmlFor="cow_id">Cow ID</Label>
            <Select onValueChange={(v) => setValue("cow_id", v)} defaultValue={defaultId ?? undefined}>
              <SelectTrigger id="cow_id">
                <SelectValue placeholder="Select Cow ID" />
              </SelectTrigger>
              <SelectContent>
                {ids.map((id) => (
                  <SelectItem key={id} value={id}>{id}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.cow_id && <span className="text-destructive text-sm">{errors.cow_id.message}</span>}
          </div>

          <div className="grid gap-2">
            <Label htmlFor="breed">Breed</Label>
            <Input id="breed" {...register("breed")} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="purchased_from">Purchased From</Label>
            <Input id="purchased_from" {...register("purchased_from")} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="first_delivery_date">First Delivery Date</Label>
            <Input id="first_delivery_date" type="date" {...register("first_delivery_date")} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="last_checkup">Last Checkup Date</Label>
            <Input id="last_checkup" type="date" {...register("last_checkup")} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="health_status">Health Status</Label>
            <Select onValueChange={(v) => setValue("health_status", v as FormValues["health_status"])}>
              <SelectTrigger id="health_status">
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                {(["Healthy", "Sick", "Pregnant", "Other"] as const).map((s) => (
                  <SelectItem key={s} value={s}>{s}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="grid gap-2">
            <Label htmlFor="last_insemination_date">Last Insemination Date</Label>
            <Input id="last_insemination_date" type="date" {...register("last_insemination_date")} />
          </div>

          <div className="grid gap-2">
            <Label htmlFor="milk_yield">Milk Yield (L/day)</Label>
            <Input id="milk_yield" type="number" step="0.1" {...register("milk_yield")} />
          </div>

          <div className="sm:col-span-2 grid gap-2">
            <Label htmlFor="notes">Notes</Label>
            <Textarea id="notes" rows={3} {...register("notes")} />
          </div>

          {/* Insemination Records Section */}
          <div className="sm:col-span-2 mt-6">
            <h3 className="text-lg font-semibold mb-4">Insemination Records</h3>
            {inseminationRecords.map((record, index) => (
              <div key={index} className="relative grid grid-cols-4 gap-4 mb-4 p-4 border rounded">
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                  onClick={() => deleteInseminationRecord(index)}
                >
                  <DeleteIcon />
                </Button>
                <div className="grid gap-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={record.date}
                    onChange={(e) => updateInseminationRecord(index, 'date', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Technician</Label>
                  <Input
                    value={record.technician}
                    onChange={(e) => updateInseminationRecord(index, 'technician', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Result</Label>
                  <Select
                    onValueChange={(v) => updateInseminationRecord(index, 'result', v)}
                    value={record.result}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select result" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Successful">Successful</SelectItem>
                      <SelectItem value="Failed">Failed</SelectItem>
                      <SelectItem value="Pending">Pending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Notes</Label>
                  <Input
                    value={record.notes}
                    onChange={(e) => updateInseminationRecord(index, 'notes', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addInseminationRecord}
              className="mt-2"
            >
              Add Insemination Record
            </Button>
          </div>

          {/* Medical Tests Section */}
          <div className="sm:col-span-2 mt-6">
            <h3 className="text-lg font-semibold mb-4">Medical Tests</h3>
            {medicalTests.map((test, index) => (
              <div key={index} className="relative grid grid-cols-4 gap-4 mb-4 p-4 border rounded">
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                  onClick={() => deleteMedicalTest(index)}
                >
                  <DeleteIcon />
                </Button>
                <div className="grid gap-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={test.date}
                    onChange={(e) => updateMedicalTest(index, 'date', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Test Type</Label>
                  <Select
                    onValueChange={(v) => updateMedicalTest(index, 'test_type', v)}
                    value={test.test_type}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select test type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Pregnancy">Pregnancy Test</SelectItem>
                      <SelectItem value="Blood">Blood Test</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Result</Label>
                  <Select
                    onValueChange={(v) => updateMedicalTest(index, 'result', v)}
                    value={test.result}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select result" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Positive">Positive</SelectItem>
                      <SelectItem value="Negative">Negative</SelectItem>
                      <SelectItem value="Normal">Normal</SelectItem>
                      <SelectItem value="Abnormal">Abnormal</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Notes</Label>
                  <Input
                    value={test.notes}
                    onChange={(e) => updateMedicalTest(index, 'notes', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addMedicalTest}
              className="mt-2"
            >
              Add Medical Test
            </Button>
          </div>

          {/* Deliveries Section */}
          <div className="sm:col-span-2 mt-6">
            <h3 className="text-lg font-semibold mb-4">Deliveries</h3>
            {deliveries.map((delivery, index) => (
              <div key={index} className="relative grid grid-cols-4 gap-4 mb-4 p-4 border rounded">
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                  onClick={() => deleteDelivery(index)}
                >
                  <DeleteIcon />
                </Button>
                <div className="grid gap-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={delivery.date}
                    onChange={(e) => updateDelivery(index, 'date', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Calf ID</Label>
                  <Input
                    value={delivery.calf_id}
                    onChange={(e) => updateDelivery(index, 'calf_id', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Gender</Label>
                  <Select
                    onValueChange={(v) => updateDelivery(index, 'gender', v)}
                    value={delivery.gender}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Male">Male</SelectItem>
                      <SelectItem value="Female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Notes</Label>
                  <Input
                    value={delivery.notes}
                    onChange={(e) => updateDelivery(index, 'notes', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addDelivery}
              className="mt-2"
            >
              Add Delivery
            </Button>
          </div>

          {/* Timeline Section */}
          <div className="sm:col-span-2 mt-6">
            <h3 className="text-lg font-semibold mb-4">Timeline Events</h3>
            {timelineEvents.map((event, index) => (
              <div key={index} className="relative grid grid-cols-3 gap-4 mb-4 p-4 border rounded">
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute -top-2 -right-2 h-6 w-6 rounded-full"
                  onClick={() => deleteTimelineEvent(index)}
                >
                  <DeleteIcon />
                </Button>
                <div className="grid gap-2">
                  <Label>Date</Label>
                  <Input
                    type="date"
                    value={event.date}
                    onChange={(e) => updateTimelineEvent(index, 'date', e.target.value)}
                  />
                </div>
                <div className="grid gap-2">
                  <Label>Type</Label>
                  <Select
                    onValueChange={(v) => updateTimelineEvent(index, 'type', v)}
                    value={event.type}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select event type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="delivery">Delivery</SelectItem>
                      <SelectItem value="insemination">Insemination</SelectItem>
                      <SelectItem value="medical">Medical</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label>Description</Label>
                  <Input
                    value={event.description}
                    onChange={(e) => updateTimelineEvent(index, 'description', e.target.value)}
                  />
                </div>
              </div>
            ))}
            <Button
              type="button"
              variant="outline"
              onClick={addTimelineEvent}
              className="mt-2"
            >
              Add Timeline Event
            </Button>
          </div>

          <div className="sm:col-span-2">
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default DataEntryForm;
