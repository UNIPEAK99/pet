import { supabase } from '../lib/supabaseClient';
import type { AdoptionApplication } from '../types/database';

export interface ApplicationData {
    petId: string;
    homeType: 'Apartment' | 'House';
    petExperience: string;
    motivation: string;
}

// Submit adoption application
export async function submitApplication(data: ApplicationData): Promise<string> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('User not authenticated');
    }

    const { data: application, error } = await supabase
        .from('adoption_applications')
        .insert({
            user_id: user.id,
            pet_id: data.petId,
            home_type: data.homeType,
            pet_experience: data.petExperience,
            motivation: data.motivation,
            status: 'Pending',
        })
        .select()
        .single();

    if (error) {
        console.error('Error submitting application:', error);
        throw error;
    }

    return application.id;
}

// Get user's applications
export async function getMyApplications(): Promise<AdoptionApplication[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return [];
    }

    const { data, error } = await supabase
        .from('adoption_applications')
        .select(`
      *,
      pets (
        name,
        breed,
        images
      )
    `)
        .eq('user_id', user.id)
        .order('submitted_at', { ascending: false });

    if (error) {
        console.error('Error fetching applications:', error);
        throw error;
    }

    return data || [];
}

// Get application by ID
export async function getApplicationById(id: string): Promise<AdoptionApplication | null> {
    const { data, error } = await supabase
        .from('adoption_applications')
        .select(`
      *,
      pets (
        name,
        breed,
        images,
        location
      )
    `)
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching application:', error);
        return null;
    }

    return data;
}

// Withdraw application
export async function withdrawApplication(id: string): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('User not authenticated');
    }

    const { error } = await supabase
        .from('adoption_applications')
        .update({ status: 'Withdrawn' })
        .eq('id', id)
        .eq('user_id', user.id);

    if (error) {
        console.error('Error withdrawing application:', error);
        throw error;
    }
}

// Check if user has pending application for a pet
export async function hasPendingApplication(petId: string): Promise<boolean> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return false;
    }

    const { data, error } = await supabase
        .from('adoption_applications')
        .select('id')
        .eq('user_id', user.id)
        .eq('pet_id', petId)
        .eq('status', 'Pending')
        .limit(1);

    if (error) {
        console.error('Error checking application:', error);
        return false;
    }

    return (data?.length || 0) > 0;
}
