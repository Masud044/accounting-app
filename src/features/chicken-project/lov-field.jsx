import { FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const NONE = "__none__";

// options: [{ value: string, label: string }]
export default function LovField({ control, name, label, options, isLoading, disabled }) {
  return (
    <FormField control={control} name={name} render={({ field }) => {
      // purono hate-lekha value list-e na thakleo jeno haray na
      const items = !field.value || options.some((o) => o.value === field.value)
        ? options
        : [...options, { value: field.value, label: field.value }];
      return (
        <FormItem>
          <FormLabel>{label}</FormLabel>
          <Select
            value={field.value || ""}
            onValueChange={(v) => v && field.onChange(v === NONE ? "" : v)}
            disabled={disabled || isLoading}
          >
            <FormControl>
              <SelectTrigger className="w-full">
                <SelectValue placeholder={isLoading ? "Loading..." : `Select ${label.toLowerCase()}`} />
              </SelectTrigger>
            </FormControl>
            <SelectContent className="z-110">
              <SelectItem value={NONE}>None</SelectItem>
              {items.map((o) => (
                <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <FormMessage />
        </FormItem>
      );
    }} />
  );
}