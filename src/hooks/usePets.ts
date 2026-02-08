import { useState, useEffect, useCallback } from 'react';
import { getPets, getPetById, type PetWithShelter } from '../api/pets';
import { getFavorites, toggleFavorite as apiToggleFavorite } from '../api/favorites';

interface UsePetsResult {
    pets: PetWithShelter[];
    loading: boolean;
    error: Error | null;
    refetch: () => Promise<void>;
}

// Hook to fetch pets
export function usePets(type?: 'Dog' | 'Cat'): UsePetsResult {
    const [pets, setPets] = useState<PetWithShelter[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<Error | null>(null);

    const fetchPets = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const data = await getPets(type);
            setPets(data);
        } catch (err) {
            setError(err instanceof Error ? err : new Error('Failed to fetch pets'));
        } finally {
            setLoading(false);
        }
    }, [type]);

    useEffect(() => {
        fetchPets();
    }, [fetchPets]);

    return { pets, loading, error, refetch: fetchPets };
}

// Hook to fetch single pet
export function usePet(id: string | null) {
    const [pet, setPet] = useState<PetWithShelter | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    useEffect(() => {
        if (!id) {
            setPet(null);
            return;
        }

        setLoading(true);
        setError(null);

        getPetById(id)
            .then(data => {
                setPet(data);
            })
            .catch(err => {
                setError(err instanceof Error ? err : new Error('Failed to fetch pet'));
            })
            .finally(() => {
                setLoading(false);
            });
    }, [id]);

    return { pet, loading, error };
}

// Hook to manage favorites
export function useFavorites() {
    const [favorites, setFavorites] = useState<string[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getFavorites()
            .then(setFavorites)
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    const toggleFavorite = async (petId: string) => {
        try {
            const isFavorited = await apiToggleFavorite(petId);
            if (isFavorited) {
                setFavorites(prev => [...prev, petId]);
            } else {
                setFavorites(prev => prev.filter(id => id !== petId));
            }
            return isFavorited;
        } catch (err) {
            console.error('Failed to toggle favorite:', err);
            return favorites.includes(petId);
        }
    };

    const isFavorited = (petId: string) => favorites.includes(petId);

    return { favorites, loading, toggleFavorite, isFavorited };
}
