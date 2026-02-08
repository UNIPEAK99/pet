import { supabase } from '../lib/supabaseClient';
import type { PetWithShelter } from './pets';

// Get user's favorites
export async function getFavorites(): Promise<string[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return [];
    }

    const { data, error } = await supabase
        .from('favorites')
        .select('pet_id')
        .eq('user_id', user.id);

    if (error) {
        console.error('Error fetching favorites:', error);
        throw error;
    }

    return (data || []).map(f => f.pet_id);
}

// Get favorite pets with full details
export async function getFavoritePets(): Promise<PetWithShelter[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return [];
    }

    const { data, error } = await supabase
        .from('favorites')
        .select(`
      pets (
        *,
        shelters (
          name,
          address,
          map_image
        )
      )
    `)
        .eq('user_id', user.id);

    if (error) {
        console.error('Error fetching favorite pets:', error);
        throw error;
    }

    return (data || []).map((f: any) => ({
        ...f.pets,
        isNew: f.pets.is_new,
        shelter: f.pets.shelters ? {
            name: f.pets.shelters.name,
            address: f.pets.shelters.address,
            mapImage: f.pets.shelters.map_image || '',
        } : {
            name: f.pets.location,
            address: 'Unknown',
            mapImage: '',
        }
    }));
}

// Add pet to favorites
export async function addFavorite(petId: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('User not authenticated');
    }

    const { error } = await supabase
        .from('favorites')
        .insert({
            user_id: user.id,
            pet_id: petId,
        });

    if (error) {
        // Ignore unique constraint errors (already favorited)
        if (error.code !== '23505') {
            console.error('Error adding favorite:', error);
            throw error;
        }
    }
}

// Remove pet from favorites
export async function removeFavorite(petId: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('User not authenticated');
    }

    const { error } = await supabase
        .from('favorites')
        .delete()
        .eq('user_id', user.id)
        .eq('pet_id', petId);

    if (error) {
        console.error('Error removing favorite:', error);
        throw error;
    }
}

// Toggle favorite status
export async function toggleFavorite(petId: string): Promise<boolean> {
    const favorites = await getFavorites();
    const isFavorited = favorites.includes(petId);

    if (isFavorited) {
        await removeFavorite(petId);
        return false;
    } else {
        await addFavorite(petId);
        return true;
    }
}
