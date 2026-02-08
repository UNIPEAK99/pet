import { supabase } from '../lib/supabaseClient';

export interface MessageWithDetails {
    id: string;
    sender: string;
    avatar: string;
    content: string;
    time: string;
    unread?: boolean;
    petContext?: string;
    isReply?: boolean;
}

// Get messages for current user
export async function getMessages(): Promise<MessageWithDetails[]> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.log('No user logged in, returning empty messages');
        return [];
    }

    const { data, error } = await supabase
        .from('messages')
        .select(`
      *,
      sender:profiles!sender_id (
        full_name,
        avatar_url
      ),
      shelters (
        name
      ),
      pets (
        name,
        breed
      )
    `)
        .or(`receiver_id.eq.${user.id},sender_id.eq.${user.id}`)
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching messages:', error);
        throw error;
    }

    return (data || []).map(msg => ({
        id: msg.id,
        sender: msg.shelters?.name || msg.sender?.full_name || 'Unknown',
        avatar: msg.sender?.avatar_url || 'https://via.placeholder.com/100',
        content: msg.content,
        time: formatMessageTime(msg.created_at),
        unread: !msg.is_read,
        petContext: msg.pets ? `${msg.pets.name} (${msg.pets.breed})` : msg.pet_context,
        isReply: msg.sender_id !== user.id,
    }));
}

// Send a message
export async function sendMessage(
    receiverId: string | null,
    shelterId: string | null,
    petId: string | null,
    content: string
): Promise<void> {
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('User not authenticated');
    }

    const { error } = await supabase
        .from('messages')
        .insert({
            sender_id: user.id,
            receiver_id: receiverId,
            shelter_id: shelterId,
            pet_id: petId,
            content,
            is_read: false,
        });

    if (error) {
        console.error('Error sending message:', error);
        throw error;
    }
}

// Mark message as read
export async function markMessageAsRead(messageId: string): Promise<void> {
    const { error } = await supabase
        .from('messages')
        .update({ is_read: true })
        .eq('id', messageId);

    if (error) {
        console.error('Error marking message as read:', error);
        throw error;
    }
}

// Helper to format message time
function formatMessageTime(timestamp: string): string {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}M AGO`;
    if (diffHours < 24) return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return date.toLocaleDateString('en-US', { weekday: 'long' });
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
