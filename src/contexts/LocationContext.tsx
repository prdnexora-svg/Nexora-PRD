import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

interface LocationContextType {
  location: string;
  setLocation: (loc: string) => void;
  availableLocations: string[];
}

const LocationContext = createContext<LocationContextType | undefined>(undefined);

export function LocationProvider({ children }: { children: ReactNode }) {
  const [location, setLocation] = useState('Jaipur');
  const [availableLocations, setAvailableLocations] = useState<string[]>([
    'Malviya Nagar', 'Vaishali Nagar', 'C Scheme', 'Raja Park', 'Mansarovar', 
    'Bani Park', 'Civil Lines', 'Jagatpura', 'Pratap Nagar', 'Gopalpura', 
    'Jhotwara', 'Sanganer', 'Vidhyadhar Nagar', 'Muralipura', 'Tonk Road', 
    'Ajmer Road', 'Sirsi Road', 'Kalwar Road', 'Agra Road', 'Amer', 
    'Sitapura', 'Sodala', 'Shyam Nagar', 'Nirman Nagar', 'Adarsh Nagar', 
    'Jawahar Nagar', 'Pink City', 'MI Road', 'Khatipura'
  ]);

  useEffect(() => {
    async function fetchLocations() {
      try {
        if (!import.meta.env.VITE_SUPABASE_URL || import.meta.env.VITE_SUPABASE_URL === 'https://placeholder.supabase.co' || !import.meta.env.VITE_SUPABASE_ANON_KEY) {
          return;
        }

        const { data, error } = await (supabase
          .from('tenants' as any) as any)
          .select('city')
          .not('city', 'is', null);

        if (error) {
          console.warn('Error fetching locations:', error);
          return;
        }

        if (data && data.length > 0) {
          // get unique cities and filter out nulls/empty strings
          const uniqueLocations = Array.from(new Set(data.map(item => item.city).filter(Boolean)));
          
          if (uniqueLocations.length > 0) {
            setAvailableLocations(uniqueLocations);
          }
        }
      } catch (error) {
        console.warn('Failed to fetch locations:', error);
      }
    }

    fetchLocations();
  }, []);

  return (
    <LocationContext.Provider value={{ location, setLocation, availableLocations }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocationContext() {
  const context = useContext(LocationContext);
  if (context === undefined) {
    throw new Error('useLocationContext must be used within a LocationProvider');
  }
  return context;
}
