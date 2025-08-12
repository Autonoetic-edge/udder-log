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
import { addOrUpdateCow, getAllCows } from "@/lib/api";
import { useToast } from "@/hooks/use-toast";
import { useSearchParams } from "react-router-dom";
import { sampleCows, type Cow } from "@/data/sampleCows";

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
});

type FormValues = z.infer<typeof schema>;

const DataEntryForm = () => {
  const { toast } = useToast();
  const [params] = useSearchParams();
  const defaultId = params.get("cow_id") ?? undefined;

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { cow_id: defaultId },
  });

  const [ids, setIds] = useState<string[]>(sampleCows.map((c) => c.cow_id));

  useEffect(() => {
    // Try fetch for IDs (non-blocking); we don't need to await this as we already have sample fallback
    getAllCows().then((cows) => {
      setIds(cows.map((c) => c.cow_id));
      // If editing and cow exists in API, hydrate fields
      if (defaultId) {
        const found = cows.find((c) => c.cow_id === defaultId);
        if (found) {
          setValue("cow_id", found.cow_id);
          setValue("breed", found.breed ?? "");
          setValue("purchased_from", found.purchased_from ?? "");
          setValue("first_delivery_date", found.first_delivery_date ?? "");
          setValue("last_checkup", found.last_checkup ?? "");
          setValue("health_status", (found.health_status as any) ?? undefined);
          setValue("last_insemination_date", found.last_insemination_date ?? "");
          setValue("milk_yield", found.milk_yield ?? "");
          setValue("notes", found.notes ?? "");
        }
      }
    });
  }, [defaultId, setValue]);

  const onSubmit = async (values: FormValues) => {
    const res = await addOrUpdateCow(values as Cow);
    toast({
      title: res.success ? "Saved" : "Failed",
      description: res.message ?? (res.success ? "Record saved" : "Unable to save record"),
    });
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

          <div className="sm:col-span-2">
            <Button type="submit" disabled={isSubmitting}>{isSubmitting ? "Saving..." : "Save"}</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export default DataEntryForm;
