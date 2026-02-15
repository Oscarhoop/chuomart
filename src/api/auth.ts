import { supabase } from '../utils/supabase';

/**
 * Fetches the public profile of a user from the 'users' table.
 */
export async function getUserProfile(userId: string) {
  if (!supabase) throw new Error('Supabase client unavailable');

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
  if (!supabase) throw new Error('Supabase client unavailable');

  const { error } = await supabase
    .from('users')
    .upsert(profileData, { onConflict: 'id' });

  if (error) throw error;
}

export function isProfileComplete(profile: any): boolean {
  if (!profile) return false;
  return Boolean(
    profile.full_name &&
    profile.whatsapp_number &&
    profile.campus
  );
}