export type Json =
    | string
    | number
    | boolean
    | null
    | { [key: string]: Json | undefined }
    | Json[]

export interface Database {
    public: {
        Tables: {
            pets: {
                Row: {
                    id: string
                    type: 'Dog' | 'Cat'
                    name: string
                    breed: string
                    age: string
                    distance: string | null
                    location: string
                    gender: 'Male' | 'Female'
                    weight: string | null
                    color: string | null
                    images: string[]
                    description: string | null
                    tags: { icon: string; label: string }[]
                    shelter_id: string | null
                    status: 'Available' | 'In Process' | 'Adopted'
                    is_new: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: Omit<Database['public']['Tables']['pets']['Row'], 'id' | 'created_at' | 'updated_at'>
                Update: Partial<Database['public']['Tables']['pets']['Insert']>
            }
            shelters: {
                Row: {
                    id: string
                    name: string
                    address: string
                    map_image: string | null
                    phone: string | null
                    email: string | null
                    is_open: boolean
                    created_at: string
                    updated_at: string
                }
                Insert: Omit<Database['public']['Tables']['shelters']['Row'], 'id' | 'created_at' | 'updated_at'>
                Update: Partial<Database['public']['Tables']['shelters']['Insert']>
            }
            profiles: {
                Row: {
                    id: string
                    full_name: string | null
                    avatar_url: string | null
                    location: string | null
                    member_since: string
                    created_at: string
                    updated_at: string
                }
                Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
                Update: Partial<Database['public']['Tables']['profiles']['Insert']>
            }
            favorites: {
                Row: {
                    id: string
                    user_id: string
                    pet_id: string
                    created_at: string
                }
                Insert: Omit<Database['public']['Tables']['favorites']['Row'], 'id' | 'created_at'>
                Update: Partial<Database['public']['Tables']['favorites']['Insert']>
            }
            messages: {
                Row: {
                    id: string
                    sender_id: string | null
                    receiver_id: string | null
                    shelter_id: string | null
                    pet_id: string | null
                    content: string
                    is_read: boolean
                    pet_context: string | null
                    created_at: string
                }
                Insert: Omit<Database['public']['Tables']['messages']['Row'], 'id' | 'created_at'>
                Update: Partial<Database['public']['Tables']['messages']['Insert']>
            }
            adoption_applications: {
                Row: {
                    id: string
                    user_id: string
                    pet_id: string
                    home_type: 'Apartment' | 'House' | null
                    pet_experience: string | null
                    motivation: string | null
                    status: 'Pending' | 'Approved' | 'Rejected' | 'Withdrawn'
                    submitted_at: string
                    reviewed_at: string | null
                    created_at: string
                    updated_at: string
                }
                Insert: Omit<Database['public']['Tables']['adoption_applications']['Row'], 'id' | 'created_at' | 'updated_at' | 'submitted_at'>
                Update: Partial<Database['public']['Tables']['adoption_applications']['Insert']>
            }
        }
    }
}

// Re-export types for convenience
export type Pet = Database['public']['Tables']['pets']['Row'];
export type Shelter = Database['public']['Tables']['shelters']['Row'];
export type Profile = Database['public']['Tables']['profiles']['Row'];
export type Favorite = Database['public']['Tables']['favorites']['Row'];
export type Message = Database['public']['Tables']['messages']['Row'];
export type AdoptionApplication = Database['public']['Tables']['adoption_applications']['Row'];
