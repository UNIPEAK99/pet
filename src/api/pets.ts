import { supabase } from '../lib/supabaseClient';
import type { Pet } from '../types/database';

export interface PetWithShelter extends Omit<Pet, 'shelter_id'> {
    shelter: {
        name: string;
        address: string;
        mapImage: string;
    };
}

// Transform database pet to frontend format
function transformPet(pet: any): PetWithShelter {
    return {
        ...pet,
        isNew: pet.is_new,
        shelter: pet.shelters ? {
            name: pet.shelters.name,
            address: pet.shelters.address,
            mapImage: pet.shelters.map_image || '',
        } : {
            name: pet.location,
            address: 'Unknown',
            mapImage: '',
        }
    };
}

// Get all pets
export async function getPets(type?: 'Dog' | 'Cat'): Promise<PetWithShelter[]> {
    let query = supabase
        .from('pets')
        .select(`
      *,
      shelters (
        name,
        address,
        map_image
      )
    `)
        .order('created_at', { ascending: false });

    if (type) {
        query = query.eq('type', type);
    }

    const { data, error } = await query;

    if (error) {
        console.error('Error fetching pets:', error);
        throw error;
    }

    return (data || []).map(transformPet);
}

// Get pet by ID
export async function getPetById(id: string): Promise<PetWithShelter | null> {
    const { data, error } = await supabase
        .from('pets')
        .select(`
      *,
      shelters (
        name,
        address,
        map_image
      )
    `)
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching pet:', error);
        return null;
    }

    return data ? transformPet(data) : null;
}

// Search pets by breed or name
export async function searchPets(query: string): Promise<PetWithShelter[]> {
    const { data, error } = await supabase
        .from('pets')
        .select(`
      *,
      shelters (
        name,
        address,
        map_image
      )
    `)
        .or(`name.ilike.%${query}%,breed.ilike.%${query}%`)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error searching pets:', error);
        throw error;
    }

    return (data || []).map(transformPet);
}

// Get available pets count
export async function getAvailablePetsCount(): Promise<number> {
    const { count, error } = await supabase
        .from('pets')
        .select('*', { count: 'exact', head: true })
        .eq('status', 'Available');

    if (error) {
        console.error('Error counting pets:', error);
        return 0;
    }

    return count || 0;
}
