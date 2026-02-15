import { supabase } from '../lib/supabase';

/**
 * Fetches the public profile of a user from the 'users' table.
 */
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();
  
  if (error && error.code !== 'PGRST116') throw error; // PGRST116 is 'no rows found'
  return data;
}

/**
 * Saves or updates the user's campus and WhatsApp details.
 * Also handles initial name/email for Google users.
 */
export async function saveUserProfile(profileData: {
  id: string;
  full_name: string;
  email: string;
  campus: string;
  whatsapp_number: string;
}) {
  const { error } = await supabase
    .from('users')
    .upsert(profileData, { onConflict: 'id' });

  if (error) throw error;
}