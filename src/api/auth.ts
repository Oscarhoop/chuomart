import { supabase } from '../utils/supabase'

codex/update-sellitemform-to-use-createnewitem-zmfdxa
export type UserProfile = {
  id: string
  campus: string | null
  whatsapp_number: string | null
}

main
export async function registerUser(
  email: string,
  password: string,
  fullName: string,
  campus: string,
  whatsappNumber: string,
) {
codex/update-sellitemform-to-use-createnewitem-zmfdxa
  if (!supabase) throw new Error('Supabase client not initialized')

main
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  })

  if (authError) {
    throw new Error(`Failed to register user: ${authError.message}`)
  }

  const userId = authData.user?.id

  if (!userId) {
    throw new Error('User registration succeeded but no user ID was returned.')
  }

  const { error: profileError } = await supabase.from('users').insert({
    id: userId,
    full_name: fullName,
    email,
    campus,
    whatsapp_number: whatsappNumber,
  })

  if (profileError) {
    throw new Error(`Failed to create user profile: ${profileError.message}`)
  }

  return authData
}

export async function loginUser(email: string, password: string) {
codex/update-sellitemform-to-use-createnewitem-zmfdxa

  if (!supabase) throw new Error('Supabase client not initialized')

main
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) {
    throw new Error(`Failed to login: ${error.message}`)
  }

  return data
}

export async function signInWithGoogle() {
codex/update-sellitemform-to-use-createnewitem-zmfdxa

  if (!supabase) throw new Error('Supabase client not initialized')

main
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${window.location.origin}/marketplace`,
    },
  })

  if (error) {
    throw new Error(`Failed to sign in with Google: ${error.message}`)
  }

  return data
}
codex/update-sellitemform-to-use-createnewitem-zmfdxa

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const { data, error } = await supabase
    .from('users')
    .select('id, campus, whatsapp_number')
    .eq('id', userId)
    .maybeSingle()

  if (error) {
    throw new Error(`Failed to fetch user profile: ${error.message}`)
  }

  return (data as UserProfile | null) ?? null
}

export async function saveUserProfile(campus: string, whatsappNumber: string) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError) {
    throw new Error(`Failed to get current user: ${userError.message}`)
  }

  if (!user) {
    throw new Error('You need to be logged in to save your profile.')
  }

  const fullName =
    ((user.user_metadata?.full_name ?? user.user_metadata?.name) as string | undefined)?.trim() ||
    (user.email?.split('@')[0] ?? 'Student User')

  const { error } = await supabase.from('users').upsert(
    {
      id: user.id,
      full_name: fullName,
      email: user.email ?? `${user.id}@example.com`,
      campus,
      whatsapp_number: whatsappNumber,
    },
    { onConflict: 'id' },
  )

  if (error) {
    throw new Error(`Failed to save profile: ${error.message}`)
  }
}

export function isProfileComplete(profile: UserProfile | null): boolean {
  return Boolean(profile?.campus?.trim() && profile?.whatsapp_number?.trim())
}
main
