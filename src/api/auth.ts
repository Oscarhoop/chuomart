import { supabase } from '../utils/supabase'

export async function registerUser(
  email: string,
  password: string,
  fullName: string,
  campus: string,
  whatsappNumber: string,
) {
codex/update-sellitemform-to-use-createnewitem-bbkicq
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
codex/update-sellitemform-to-use-createnewitem-bbkicq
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
codex/update-sellitemform-to-use-createnewitem-bbkicq

export async function signInWithGoogle() {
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
main
