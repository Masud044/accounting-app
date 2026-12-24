// // import { useEffect } from "react";
// // import { useForm } from "react-hook-form";
// // import { zodResolver } from "@hookform/resolvers/zod";
// // import * as z from "zod";
// // import { toast } from "react-toastify";
// // import {
// //   Sheet,
// //   SheetContent,
// //   SheetHeader,
// //   SheetTitle,
// //   SheetDescription,
// // } from "@/components/ui/sheet";
// // import { Button } from "@/components/ui/button";
// // import { Input } from "@/components/ui/input";
// // import { Textarea } from "@/components/ui/textarea";
// // import {
// //   Form,
// //   FormControl,
// //   FormField,
// //   FormItem,
// //   FormLabel,
// //   FormMessage,
// // } from "@/components/ui/form";
// // import { Bird } from "lucide-react";
// // import { Spinner } from "@/components/ui/spinner";
// // import { useUpdateChickenProject } from "./queries";
// // import { useAuthUserId } from "@/hooks/use-auth-helper-id";

// // const formSchema = z.object({
// //   lot:         z.coerce.number().optional().or(z.literal("")),
// //   description: z.string().max(500).optional(),
// //   shade:       z.string().max(100).optional(),
// // });

// // const defaultValues = {
// //   lot:         "",
// //   description: "",
// //   shade:       "",
// // };

// // export default function UpdateChickenProjectSheet({ open, onOpenChange, showConfirmation, record }) {
// //   const updateMutation = useUpdateChickenProject();
// //   const userId = useAuthUserId();

// //   const form = useForm({
// //     resolver: zodResolver(formSchema),
// //     defaultValues,
// //   });

// //   const { formState: { isDirty } } = form;

// //   useEffect(() => {
// //     if (open && record) {
// //       form.reset({
// //         lot:         record.LOT ?? "",
// //         description: record.DESCRIPTION ?? "",
// //         shade:       record.SHADE ?? "",
// //       });
// //     }
// //   }, [open, record?.ID]);

// //   const onSubmit = async (data) => {
// //     if (!record?.ID) { toast.error("Record ID is missing."); return; }
// //     try {
// //       await updateMutation.mutateAsync({
// //         id: record.ID,
// //         data: {
// //           lot:         data.lot === "" ? null : data.lot,
// //           description: data.description || null,
// //           shade:       data.shade || null,
// //           updateBy:    userId,
// //         },
// //       });
// //       toast.success("Chicken project updated successfully!");
// //       form.reset();
// //       onOpenChange(false);
// //     } catch (err) {
// //       toast.error(err?.message || "Failed to update record. Please try again.");
// //     }
// //   };

// //   const handleCancel = async () => {
// //     if (isDirty && showConfirmation) {
// //       const confirmed = await showConfirmation({
// //         title: "Discard changes?",
// //         description: "You have unsaved changes. Are you sure you want to close without saving?",
// //         confirmText: "Discard",
// //         cancelText: "Keep Editing",
// //         variant: "destructive",
// //       });
// //       if (!confirmed) return;
// //     }
// //     form.reset();
// //     onOpenChange(false);
// //   };

// //   const isSubmitting = updateMutation.isPending;

// //   return (
// //     <Sheet open={open} onOpenChange={(isOpen) => { if (!isOpen) handleCancel(); }}>
// //       <SheetContent className="sm:max-w-md w-full flex flex-col gap-0 p-0 z-105">

// //         {/* Header */}
// //         <SheetHeader className="px-6 py-5 border-b border-border shrink-0">
// //           <div className="flex items-center gap-3">
// //             <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
// //               <Bird className="h-5 w-5 text-primary" />
// //             </div>
// //             <div>
// //               <SheetTitle>Update Chicken Project</SheetTitle>
// //               <SheetDescription>Editing record #{record?.ID}</SheetDescription>
// //             </div>
// //           </div>
// //         </SheetHeader>

// //         {/* Form */}
// //         <Form {...form}>
// //           <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-hidden">
// //             <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

// //               {/* Chicken Number - read only, auto computed */}
// //               <FormItem>
// //                 <FormLabel>Chicken Number</FormLabel>
// //                 <FormControl>
// //                   <Input
// //                     type="text"
// //                     value={Number(record?.CHICKEN_NUMBER || 0).toLocaleString()}
// //                     disabled
// //                     readOnly
// //                   />
// //                 </FormControl>
// //                 <p className="text-xs text-muted-foreground">
// //                   Auto-calculated from total quantity in Details. Edit Details to change this.
// //                 </p>
// //               </FormItem>

// //               {/* Shade */}
// //               <FormField control={form.control} name="shade" render={({ field }) => (
// //                 <FormItem>
// //                   <FormLabel>Shade</FormLabel>
// //                   <FormControl>
// //                     <Input type="text" placeholder="Optional" disabled={isSubmitting} {...field} />
// //                   </FormControl>
// //                   <FormMessage />
// //                 </FormItem>
// //               )} />

// //               {/* Lot */}
// //               <FormField control={form.control} name="lot" render={({ field }) => (
// //                 <FormItem>
// //                   <FormLabel>Lot</FormLabel>
// //                   <FormControl>
// //                     <Input type="number" min="0" placeholder="Optional" disabled={isSubmitting} {...field} />
// //                   </FormControl>
// //                   <FormMessage />
// //                 </FormItem>
// //               )} />

// //               {/* Description */}
// //               <FormField control={form.control} name="description" render={({ field }) => (
// //                 <FormItem>
// //                   <FormLabel>Description</FormLabel>
// //                   <FormControl>
// //                     <Textarea rows={3} placeholder="Optional note" disabled={isSubmitting} {...field} />
// //                   </FormControl>
// //                   <FormMessage />
// //                 </FormItem>
// //               )} />

// //             </div>

// //             {/* Footer */}
// //             <div className="flex justify-end gap-2 px-6 py-4 border-t border-border shrink-0">
// //               <Button type="button" variant="outline" onClick={handleCancel} disabled={isSubmitting}>
// //                 Cancel
// //               </Button>
// //               <Button type="submit" disabled={isSubmitting}>
// //                 {isSubmitting ? <><Spinner className="mr-2 h-4 w-4" />Updating...</> : "Update Record"}
// //               </Button>
// //             </div>
// //           </form>
// //         </Form>
// //       </SheetContent>
// //     </Sheet>
// //   );
// // }

// import { useEffect } from "react";
// import { useForm } from "react-hook-form";
// import { zodResolver } from "@hookform/resolvers/zod";
// import * as z from "zod";
// import { toast } from "react-toastify";
// import {
//   Sheet,
//   SheetContent,
//   SheetHeader,
//   SheetTitle,
//   SheetDescription,
// } from "@/components/ui/sheet";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Form,
//   FormControl,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form";
// import { Bird } from "lucide-react";
// import { Spinner } from "@/components/ui/spinner";
// import { useUpdateChickenProject } from "./queries";
// import { useAuthUserId } from "@/hooks/use-auth-helper-id";

// const formSchema = z
//   .object({
//     lot:          z.coerce.number().optional().or(z.literal("")),
//     lotStartDate: z.string().optional(),
//     lotEndDate:   z.string().optional(),
//     description:  z.string().max(500).optional(),
//     shade:        z.string().max(100).optional(),
//   })
//   .refine(
//     (d) => !d.lotStartDate || !d.lotEndDate || d.lotEndDate >= d.lotStartDate,
//     { message: "Lot end date cannot be before lot start date", path: ["lotEndDate"] }
//   );

// const defaultValues = {
//   lot:          "",
//   lotStartDate: "",
//   lotEndDate:   "",
//   description:  "",
//   shade:        "",
// };

// export default function UpdateChickenProjectSheet({ open, onOpenChange, showConfirmation, record }) {
//   const updateMutation = useUpdateChickenProject();
//   const userId = useAuthUserId();

//   const form = useForm({
//     resolver: zodResolver(formSchema),
//     defaultValues,
//   });

//   const { formState: { isDirty } } = form;

//   useEffect(() => {
//     if (open && record) {
//       form.reset({
//         lot:          record.LOT ?? "",
//         lotStartDate: record.LOT_START_DATE ?? "",
//         lotEndDate:   record.LOT_END_DATE ?? "",
//         description:  record.DESCRIPTION ?? "",
//         shade:        record.SHADE ?? "",
//       });
//     }
//   }, [open, record?.ID]);

//   const onSubmit = async (data) => {
//     if (!record?.ID) { toast.error("Record ID is missing."); return; }
//     try {
//       await updateMutation.mutateAsync({
//         id: record.ID,
//         data: {
//           lot:          data.lot === "" ? null : data.lot,
//           lotStartDate: data.lotStartDate || null,
//           lotEndDate:   data.lotEndDate || null,
//           description:  data.description || null,
//           shade:        data.shade || null,
//           updateBy:     userId,
//         },
//       });
//       toast.success("Chicken project updated successfully!");
//       form.reset();
//       onOpenChange(false);
//     } catch (err) {
//       toast.error(err?.message || "Failed to update record. Please try again.");
//     }
//   };

//   const handleCancel = async () => {
//     if (isDirty && showConfirmation) {
//       const confirmed = await showConfirmation({
//         title: "Discard changes?",
//         description: "You have unsaved changes. Are you sure you want to close without saving?",
//         confirmText: "Discard",
//         cancelText: "Keep Editing",
//         variant: "destructive",
//       });
//       if (!confirmed) return;
//     }
//     form.reset();
//     onOpenChange(false);
//   };

//   const isSubmitting = updateMutation.isPending;

//   return (
//     <Sheet open={open} onOpenChange={(isOpen) => { if (!isOpen) handleCancel(); }}>
//       <SheetContent className="sm:max-w-md w-full flex flex-col gap-0 p-0 z-105">

//         {/* Header */}
//         <SheetHeader className="px-6 py-5 border-b border-border shrink-0">
//           <div className="flex items-center gap-3">
//             <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
//               <Bird className="h-5 w-5 text-primary" />
//             </div>
//             <div>
//               <SheetTitle>Update Chicken Project</SheetTitle>
//               <SheetDescription>Editing record #{record?.ID}</SheetDescription>
//             </div>
//           </div>
//         </SheetHeader>

//         {/* Form */}
//         <Form {...form}>
//           <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-hidden">
//             <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

//               {/* Chicken Number - read only, auto computed */}
//               <FormItem>
//                 <FormLabel>Chicken Number</FormLabel>
//                 <FormControl>
//                   <Input
//                     type="text"
//                     value={Number(record?.CHICKEN_NUMBER || 0).toLocaleString()}
//                     disabled
//                     readOnly
//                   />
//                 </FormControl>
//                 <p className="text-xs text-muted-foreground">
//                   Auto-calculated from total quantity in Details. Edit Details to change this.
//                 </p>
//               </FormItem>

//               {/* Shade */}
//               <FormField control={form.control} name="shade" render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Shade</FormLabel>
//                   <FormControl>
//                     <Input type="text" placeholder="Optional" disabled={isSubmitting} {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )} />

//               {/* Lot */}
//               <FormField control={form.control} name="lot" render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Lot</FormLabel>
//                   <FormControl>
//                     <Input type="number" min="0" placeholder="Optional" disabled={isSubmitting} {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )} />

//               {/* Lot Start / End Date */}
//               <div className="grid grid-cols-2 gap-4">
//                 <FormField control={form.control} name="lotStartDate" render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Lot Start Date</FormLabel>
//                     <FormControl>
//                       <Input type="date" disabled={isSubmitting} {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )} />

//                 <FormField control={form.control} name="lotEndDate" render={({ field }) => (
//                   <FormItem>
//                     <FormLabel>Lot End Date</FormLabel>
//                     <FormControl>
//                       <Input type="date" disabled={isSubmitting} {...field} />
//                     </FormControl>
//                     <FormMessage />
//                   </FormItem>
//                 )} />
//               </div>

//               {/* Description */}
//               <FormField control={form.control} name="description" render={({ field }) => (
//                 <FormItem>
//                   <FormLabel>Description</FormLabel>
//                   <FormControl>
//                     <Textarea rows={3} placeholder="Optional note" disabled={isSubmitting} {...field} />
//                   </FormControl>
//                   <FormMessage />
//                 </FormItem>
//               )} />

//             </div>

//             {/* Footer */}
//             <div className="flex justify-end gap-2 px-6 py-4 border-t border-border shrink-0">
//               <Button type="button" variant="outline" onClick={handleCancel} disabled={isSubmitting}>
//                 Cancel
//               </Button>
//               <Button type="submit" disabled={isSubmitting}>
//                 {isSubmitting ? <><Spinner className="mr-2 h-4 w-4" />Updating...</> : "Update Record"}
//               </Button>
//             </div>
//           </form>
//         </Form>
//       </SheetContent>
//     </Sheet>
//   );
// }

import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "react-toastify";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Bird } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";
import { useUpdateChickenProject } from "./queries";
import { useAuthUserId } from "@/hooks/use-auth-helper-id";
import { useAllChickenSheds } from "../chicken-shed/queries";
import { useAllChickenTypes } from "../chicken-type/queries";
import LovField from "./lov-field";

const formSchema = z
  .object({
    lot:           z.coerce.number().optional().or(z.literal("")),
    lotStartDate:  z.string().optional(),
    lotEndDate:    z.string().optional(),
    description:   z.string().max(500).optional(),
    shade:         z.string().max(100).optional(),
    chickenTypeId: z.string().optional(),
  })
  .refine(
    (d) => !d.lotStartDate || !d.lotEndDate || d.lotEndDate >= d.lotStartDate,
    { message: "Lot end date cannot be before lot start date", path: ["lotEndDate"] }
  );

const defaultValues = {
  lot:           "",
  lotStartDate:  "",
  lotEndDate:    "",
  description:   "",
  shade:         "",
  chickenTypeId: "",
};

export default function UpdateChickenProjectSheet({ open, onOpenChange, showConfirmation, record }) {
  const updateMutation = useUpdateChickenProject();
  const userId = useAuthUserId();
  const { data: sheds = [], isLoading: shedsLoading } = useAllChickenSheds();
  const { data: types = [], isLoading: typesLoading } = useAllChickenTypes();

  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues,
  });

  const { formState: { isDirty } } = form;

  useEffect(() => {
    if (open && record) {
      form.reset({
        lot:           record.LOT ?? "",
        lotStartDate:  record.LOT_START_DATE ?? "",
        lotEndDate:    record.LOT_END_DATE ?? "",
        description:   record.DESCRIPTION ?? "",
        shade:         record.SHADE ?? "",
        chickenTypeId: record.CHICKEN_TYPE_ID ? String(record.CHICKEN_TYPE_ID) : "",
      });
    }
  }, [open, record?.ID]);

  const onSubmit = async (data) => {
    if (!record?.ID) { toast.error("Record ID is missing."); return; }
    try {
      await updateMutation.mutateAsync({
        id: record.ID,
        data: {
          lot:           data.lot === "" ? null : data.lot,
          lotStartDate:  data.lotStartDate || null,
          lotEndDate:    data.lotEndDate || null,
          description:   data.description || null,
          shade:         data.shade || null,
          chickenTypeId: data.chickenTypeId ? Number(data.chickenTypeId) : null,
          updateBy:      userId,
        },
      });
      toast.success("Chicken project updated successfully!");
      form.reset();
      onOpenChange(false);
    } catch (err) {
      toast.error(err?.message || "Failed to update record. Please try again.");
    }
  };

  const handleCancel = async () => {
    if (isDirty && showConfirmation) {
      const confirmed = await showConfirmation({
        title: "Discard changes?",
        description: "You have unsaved changes. Are you sure you want to close without saving?",
        confirmText: "Discard",
        cancelText: "Keep Editing",
        variant: "destructive",
      });
      if (!confirmed) return;
    }
    form.reset();
    onOpenChange(false);
  };

  const isSubmitting = updateMutation.isPending;

  return (
    <Sheet open={open} onOpenChange={(isOpen) => { if (!isOpen) handleCancel(); }}>
      <SheetContent className="sm:max-w-md w-full flex flex-col gap-0 p-0 z-105">
        <SheetHeader className="px-6 py-5 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 border border-primary/20">
              <Bird className="h-5 w-5 text-primary" />
            </div>
            <div>
              <SheetTitle>Update Chicken Project</SheetTitle>
              <SheetDescription>Editing record #{record?.ID}</SheetDescription>
            </div>
          </div>
        </SheetHeader>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col flex-1 overflow-hidden">
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">

              <FormItem>
                <FormLabel>Chicken Number</FormLabel>
                <Input type="text" value={Number(record?.CHICKEN_NUMBER || 0).toLocaleString()} disabled readOnly />
                <p className="text-xs text-muted-foreground">
                  Auto-calculated from total quantity in Details. Edit Details to change this.
                </p>
              </FormItem>

              <LovField control={form.control} name="shade" label="Shade"
                isLoading={shedsLoading} disabled={isSubmitting}
                options={sheds.map((s) => ({ value: s.SHED_CODE, label: s.SHED_CODE }))} />

              <LovField control={form.control} name="chickenTypeId" label="Chicken Type"
                isLoading={typesLoading} disabled={isSubmitting}
                options={types.map((t) => ({ value: String(t.ID), label: t.NAME }))} />

              <FormField control={form.control} name="lot" render={({ field }) => (
                <FormItem>
                  <FormLabel>Lot</FormLabel>
                  <FormControl>
                    <Input type="number" min="0" placeholder="Optional" disabled={isSubmitting} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

              <div className="grid grid-cols-2 gap-4">
                <FormField control={form.control} name="lotStartDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lot Start Date</FormLabel>
                    <FormControl>
                      <Input type="date" disabled={isSubmitting} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />

                <FormField control={form.control} name="lotEndDate" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Lot End Date</FormLabel>
                    <FormControl>
                      <Input type="date" disabled={isSubmitting} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )} />
              </div>

              <FormField control={form.control} name="description" render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea rows={3} placeholder="Optional note" disabled={isSubmitting} {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />

            </div>

            <div className="flex justify-end gap-2 px-6 py-4 border-t border-border shrink-0">
              <Button type="button" variant="outline" onClick={handleCancel} disabled={isSubmitting}>
                Cancel
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? <><Spinner className="mr-2 h-4 w-4" />Updating...</> : "Update Record"}
              </Button>
            </div>
          </form>
        </Form>
      </SheetContent>
    </Sheet>
  );
}