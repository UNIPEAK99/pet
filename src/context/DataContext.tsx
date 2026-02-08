import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { PETS as STATIC_PETS, MESSAGES as STATIC_MESSAGES } from '../../data';
import type { Pet, Message } from '../types/types';

interface DataContextType {
    pets: Pet[];
    messages: Message[];
    loading: boolean;
    error: Error | null;
    usingStaticData: boolean;
    refetch: () => Promise<void>;
}

const DataContext = createContext<DataContextType | null>(null);

export function useData(): DataContextType {
    const context = useContext(DataContext);
    if (!context) {
        throw new Error('useData must be used within a DataProvider');
    }
    return context;
}

interface DataProviderProps {
    children: ReactNode;
}

export function DataProvider({ children }: DataProviderProps) {
    const [pets, setPets] = useState<Pet[]>(STATIC_PETS);
    const [messages, setMessages] = useState<Message[]>(STATIC_MESSAGES);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);
    const [usingStaticData, setUsingStaticData] = useState(true);

    const fetchData = async () => {
        // Check if Supabase is configured
        const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
        const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

        if (!supabaseUrl || !supabaseKey || supabaseUrl === 'your_supabase_project_url') {
            console.log('Supabase not configured, using static data');
            setUsingStaticData(true);
            setPets(STATIC_PETS);
            setMessages(STATIC_MESSAGES);
            setLoading(false);
            return;
        }

        setLoading(true);
        setError(null);

        try {
            // Dynamic import to avoid loading Supabase when not configured
            const { getPets } = await import('../api/pets');
            const petsData = await getPets();

            if (petsData.length > 0) {
                // Transform API data to match Pet type
                const transformedPets: Pet[] = petsData.map(p => ({
                    id: p.id,
                    type: p.type,
                    name: p.name,
                    breed: p.breed,
                    age: p.age,
                    distance: p.distance || '',
                    location: p.location,
                    gender: p.gender,
                    weight: p.weight || '',
                    color: p.color || '',
                    images: p.images,
                    description: p.description || '',
                    tags: p.tags,
                    shelter: p.shelter,
                    status: p.status,
                    isNew: p.is_new,
                }));
                setPets(transformedPets);
                setUsingStaticData(false);
            } else {
                console.log('No data in database, using static data');
                setUsingStaticData(true);
                setPets(STATIC_PETS);
            }
        } catch (err) {
            console.error('Error fetching data:', err);
            setUsingStaticData(true);
            setPets(STATIC_PETS);
            setError(err instanceof Error ? err : new Error('Failed to fetch data'));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <DataContext.Provider value={{
            pets,
            messages,
            loading,
            error,
            usingStaticData,
            refetch: fetchData,
        }}>
            {children}
        </DataContext.Provider>
    );
}
