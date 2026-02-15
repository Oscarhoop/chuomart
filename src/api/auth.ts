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
 * Updates the user's campus and WhatsApp details.
 * Performs an upsert on specific fields to avoid 'users_email_key' violation.
 */
export async function updateUserProfile(profileData: {
  id: string;
  campus: string;
  whatsapp_number: string;
}) {
  if (!supabase) throw new Error('Supabase client unavailable');

  // We strictly ONLY update these fields to avoid touching email/full_name
  // which might trigger unique constraint violations if not handled carefully
  const { error } = await supabase
    .from('users')
    .upsert(
      {
        id: profileData.id,
        campus: profileData.campus,
        whatsapp_number: profileData.whatsapp_number,
      },
      { onConflict: 'id' }
    );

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