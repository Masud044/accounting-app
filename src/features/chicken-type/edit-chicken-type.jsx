import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-toastify";
import { Bird } from "lucide-react";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useUpdateChickenType } from "./queries";

const formSchema = z.object({
  name: z.string().trim().min(1, "Type name is required").max(100, "Max 100 characters"),
});

export default function UpdateChickenTypeSheet({ open, onOpenChange, showConfirmation, record }) {
  const updateMutation = useUpdateChickenType();
  const form = useForm({ resolver: zodResolver(formSchema), defaultValues: { name: record?.NAME ?? "" } });
  const { formState: { isDirty } } = form;
  const isSubmitting = updateMutation.isPending;

  const onSubmit = async (data) => {
    try {
      await updateMutation.mutateAsync({ id: record.ID, data: { name: data.name.trim() } });
      toast.success("Chicken type updated successfully!");
      onOpenChange(false);
    } catch (err) {
      toast.error(err?.message || "Failed to update chicken type.");
    }
  };

  const handleCancel = async () => {
    if (isDirty && showConfirmation) {
      const confirmed = await showConfirmation({
        title: "Discard changes?",
        description: "You have unsaved changes. Close without saving?",
        confirmText: "Discard",
        cancelText: "Keep Editing",
        variant: "destructive",
      });
      if (!confirmed) return;
    }
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) handleCancel(); }}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Bird className="h-5 w-5 text-primary" />
            </div>
            <div className="text-left">
              <DialogTitle>Edit Chicken Type</DialogTitle>
              <DialogDescription>Update the chicken type</DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <FormField control={form.control} name="name" render={({ field }) => (
              <FormItem>
                <FormLabel>Type Name <span className="text-destructive">*</span></FormLabel>
                <FormControl>
                  <Input maxLength={100} placeholder="e.g. Layer" autoComplete="off" autoFocus
                    disabled={isSubmitting} {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />

            <DialogFooter className="gap-2 sm:gap-0">
              <Button type="button" variant="outline" onClick={handleCancel} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? <><Spinner className="mr-2 h-4 w-4" />Saving...</> : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}