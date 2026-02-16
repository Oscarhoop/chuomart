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
    .maybeSingle();

  if (error) {
    console.error('[getUserProfile] Error:', error);
    return null;
  }
  return data;
}

/**
 * Updates or creates the user's profile.
 * Tries update first; if no rows affected, inserts a new row.
 */
export async function updateUserProfile(profileData: {
  id: string;
  email: string;
  campus: string;
  whatsapp_number: string;
  full_name?: string;
}) {
  if (!supabase) throw new Error('Supabase client unavailable');

  const updateData: Record<string, string> = {
    campus: profileData.campus,
    whatsapp_number: profileData.whatsapp_number,
  };

  if (profileData.full_name) {
    updateData.full_name = profileData.full_name;
  }

  // Try update first
  const { data: updated, error: updateError } = await supabase
    .from('users')
    .update(updateData)
    .eq('id', profileData.id)
    .select();

  if (updateError) {
    console.error('[updateUserProfile] Update failed, trying insert:', updateError);
    // If update fails or updates 0 rows, try insert
    const { error: insertError } = await supabase
      .from('users')
      .insert({ id: profileData.id, email: profileData.email, ...updateData });

    if (insertError) {
      console.error('[updateUserProfile] Insert also failed:', insertError);
      throw insertError;
    }
    return;
  }

  // If update returned 0 rows, the user row doesn't exist yet — insert it
  if (!updated || updated.length === 0) {
    console.log('[updateUserProfile] No existing row, inserting new user');
    const { error: insertError } = await supabase
      .from('users')
      .insert({ id: profileData.id, email: profileData.email, ...updateData });

    if (insertError) {
      console.error('[updateUserProfile] Insert failed:', insertError);
      throw insertError;
    }
  }
}

export function isProfileComplete(profile: any): boolean {
  if (!profile) return false;
  return Boolean(
    profile.full_name &&
    profile.whatsapp_number &&
    profile.campus
  );
}