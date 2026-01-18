import { useState, useEffect } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

interface SearchBarProps {
  onSearch: (query: string) => void;
}

const SearchBar = ({ onSearch }: SearchBarProps) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, onSearch]);

  return (
    <div className="relative w-full max-w-md">
      <Search
        className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
        size={32}
        strokeWidth={1.5}
      />
      <Input
        type="text"
        placeholder="Rechercher des confidences..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="pl-12 bg-surface text-surface-foreground border-border focus:ring-accent focus:border-accent"
      />
    </div>
  );
};

export default SearchBar;
