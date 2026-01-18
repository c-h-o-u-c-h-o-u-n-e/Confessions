import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface CategoryFilterProps {
  onFilterChange: (category: string) => void;
}

const CategoryFilter = ({ onFilterChange }: CategoryFilterProps) => {
  return (
    <Select onValueChange={onFilterChange} defaultValue="all">
      <SelectTrigger className="w-full md:w-[200px] bg-surface text-surface-foreground border-border focus:ring-accent">
        <SelectValue placeholder="Catégorie" />
      </SelectTrigger>
      <SelectContent className="bg-popover text-popover-foreground border-border">
        <SelectItem value="all" className="cursor-pointer hover:bg-muted focus:bg-muted text-popover-foreground">
          Toutes les confidences
        </SelectItem>
        <SelectItem value="free" className="cursor-pointer hover:bg-muted focus:bg-muted text-popover-foreground">
          Confidences offertes
        </SelectItem>
        <SelectItem value="premium" className="cursor-pointer hover:bg-muted focus:bg-muted text-popover-foreground">
          Confidences intimes
        </SelectItem>
      </SelectContent>
    </Select>
  );
};

export default CategoryFilter;
