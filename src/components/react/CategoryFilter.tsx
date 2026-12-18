import { useState } from 'react';
import { Bookmark } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

// Radix no permite opciones con valor vacío
const ALL = 'all';
const ALL_LABEL = 'Todas las categorías';
const FEATURED = 'featured';
const FEATURED_LABEL = 'Destacados';

export interface CategoryChange {
  /** Categoría elegida, o '' para todas */
  category: string;
  featured: boolean;
}

const itemClass =
  'cursor-pointer py-2.5 pl-3 text-base focus:bg-unag-green/10 focus:text-unag-dark-green dark:focus:bg-unag-green/30 dark:focus:text-white';

interface Props {
  categories: string[];
}

/** Avisa a la página con el evento `category-change`. */
export default function CategoryFilter({ categories }: Props) {
  const [value, setValue] = useState(ALL);

  const handleChange = (next: string) => {
    setValue(next);
    document.dispatchEvent(
      new CustomEvent<CategoryChange>('category-change', {
        detail: {
          category: next === ALL || next === FEATURED ? '' : next,
          featured: next === FEATURED,
        },
      })
    );
  };

  const label =
    value === ALL ? ALL_LABEL : value === FEATURED ? FEATURED_LABEL : value;

  return (
    <Select value={value} onValueChange={handleChange}>
      <SelectTrigger
        aria-label="Filtrar por categoría"
        className="w-full cursor-pointer rounded-lg border-gray-300 bg-white px-4 text-base shadow-none data-[size=default]:h-[50px] focus-visible:border-unag-green focus-visible:ring-2 focus-visible:ring-unag-green/20 data-[state=open]:border-unag-green dark:border-unag-green dark:bg-unag-dark-green dark:hover:bg-unag-dark-green dark:focus-visible:border-unag-light-green"
      >
        <SelectValue>{label}</SelectValue>
      </SelectTrigger>

      <SelectContent
        position="popper"
        className="rounded-lg border-gray-200 dark:border-unag-green dark:bg-unag-dark-green"
      >
        <SelectItem value={ALL} className={itemClass}>
          {ALL_LABEL}
        </SelectItem>

        <SelectItem value={FEATURED} className={itemClass}>
          <span className="flex items-center gap-2">
            <Bookmark fill="currentColor" className="text-unag-green" />
            {FEATURED_LABEL}
          </span>
        </SelectItem>

        <SelectSeparator className="dark:bg-unag-green/40" />

        {categories.map((category) => (
          <SelectItem key={category} value={category} className={itemClass}>
            {category}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
