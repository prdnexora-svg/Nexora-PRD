import { createContext, useContext, useState, ReactNode } from 'react';

interface FilterContextType {
  activeFilters: string[];
  setActiveFilters: (filters: string[]) => void;
}

const FilterContext = createContext<FilterContextType | undefined>(undefined);

export function FilterProvider({ children }: { children: ReactNode }) {
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  return (
    <FilterContext.Provider value={{ activeFilters, setActiveFilters }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilterContext() {
  const context = useContext(FilterContext);
  if (context === undefined) {
    throw new Error('useFilterContext must be used within a FilterProvider');
  }
  return context;
}
