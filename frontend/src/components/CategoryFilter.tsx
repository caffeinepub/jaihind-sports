import { Category } from '../backend';

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = [
  { value: 'all', label: 'ALL' },
  { value: Category.jerseys, label: 'JERSEYS' },
  { value: Category.shoes, label: 'SHOES' },
  { value: Category.trackSuits, label: 'TRACK SUITS' },
  { value: Category.accessories, label: 'ACCESSORIES' },
];

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(cat => (
        <button
          key={cat.value}
          onClick={() => onCategoryChange(cat.value)}
          className={`font-heading text-xs tracking-widest px-4 py-2 rounded-sm border transition-all duration-200 ${
            activeCategory === cat.value
              ? 'bg-brand text-background border-brand shadow-brand'
              : 'bg-transparent text-muted-foreground border-border hover:border-brand hover:text-brand'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
