import { supabase } from '../utils/supabase'
import type { Item, MarketplaceItemDetails } from '../types/index'

type ItemRowWithRelations = {
  id: string
  seller_id: string
  category_id: string
  title: string
  description: string
  price: number
  image_url: string | null
  status: 'available' | 'reserved' | 'sold' | 'removed'
  created_at: string
  users: {
    full_name: string
    whatsapp_number: string
    campus: string
  } | null
  categories: {
    name: string
  } | null
}

export async function fetchAvailableItems(
  campusFilter?: string,
): Promise<MarketplaceItemDetails[]> {
  if (!supabase) {
    console.error('[fetchAvailableItems] Supabase client unavailable due to missing env vars.')
    return []
  }

  try {
    let query = supabase
      .from('items')
      .select(
        `
          id,
          seller_id,
          category_id,
          title,
          description,
          price,
          image_url,
          status,
          created_at,
          users!items_seller_id_fkey(full_name, whatsapp_number, campus),
          categories!items_category_id_fkey(name)
        `,
      )
      .eq('status', 'available')
      .order('created_at', { ascending: false })

    if (campusFilter?.trim()) {
      query = query.eq('users.campus', campusFilter.trim())
    }

    const { data, error } = await query

    if (error) {
      console.error('[fetchAvailableItems] Supabase query failed:', error)
      throw new Error(`Failed to fetch available items: ${error.message}`)
    }

    const rows = (data ?? []) as unknown as ItemRowWithRelations[]

    return rows
      .filter((row) => row.users && row.categories)
      .map((row) => ({
        id: row.id,
        seller_id: row.seller_id,
        category_id: row.category_id,
        title: row.title,
        description: row.description,
        price: row.price,
        image_url: row.image_url,
        status: row.status,
        created_at: row.created_at,
        seller_full_name: row.users!.full_name,
        seller_whatsapp_number: row.users!.whatsapp_number,
        seller_campus: row.users!.campus,
        category_name: row.categories!.name,
      }))
  } catch (error) {
    console.error('[fetchAvailableItems] Unexpected error:', error)
    throw error
  }
}

export async function fetchFirstUserId(): Promise<string> {
codex/update-sellitemform-to-use-createnewitem-zmfdxa
  const { data, error } = await supabase

  const client = supabase
  if (!client) throw new Error('Supabase client unavailable')

  const { data, error } = await client
main
    .from('users')
    .select('id')
    .order('id', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error) {
    throw new Error(`Failed to fetch first user ID: ${error.message}`)
  }

  if (!data?.id) {
    throw new Error('No users found to assign as seller.')
  }

  return data.id
}

export async function fetchFirstCategoryId(): Promise<string> {
codex/update-sellitemform-to-use-createnewitem-zmfdxa
  const { data, error } = await supabase

  const client = supabase
  if (!client) throw new Error('Supabase client unavailable')

  const { data, error } = await client
main
    .from('categories')
    .select('id')
    .order('id', { ascending: true })
    .limit(1)
    .maybeSingle()

  if (error) {
    throw new Error(`Failed to fetch first category ID: ${error.message}`)
  }

  if (!data?.id) {
    throw new Error('No categories found to assign to item.')
  }

  return data.id
}

export async function createNewItem(
  itemData: Omit<Item, 'id' | 'created_at'>,
): Promise<Item> {
  if (!supabase) {
    const message = '[createNewItem] Supabase client unavailable due to missing env vars.'
    console.error(message)
    throw new Error(message)
  }

  try {
    const { data, error } = await supabase.from('items').insert(itemData).select('*').single()

    if (error) {
      console.error('[createNewItem] Supabase insert failed:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      })
      throw new Error(`Failed to create item: ${error.message}`)
    }

    if (!data) {
      const message = 'Supabase insert succeeded but returned no data.'
      console.error('[createNewItem] ' + message)
      throw new Error(message)
    }

    return data as Item
  } catch (error) {
    console.error('[createNewItem] Unexpected error:', error)
    throw error
  }
}
