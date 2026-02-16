import { supabase } from '../lib/supabaseClient';
import type { Item, MarketplaceItemDetails } from '../../types';

export async function fetchAvailableItems(campusFilter?: string): Promise<MarketplaceItemDetails[]> {
  if (!supabase) {
    console.error('[fetchAvailableItems] Supabase client unavailable due to missing env vars.');
    return [];
  }

  try {
    // Fetch items without relationships first
    const { data: items, error: itemsError } = await supabase
      .from('items')
      .select('*')
      .eq('status', 'available')
      .order('created_at', { ascending: false });

    if (itemsError) {
      console.error('[fetchAvailableItems] Items fetch failed:', itemsError);
      return [];
    }

    if (!items || items.length === 0) {
      console.log('[fetchAvailableItems] No items found');
      return [];
    }

    console.log(
      `[fetchAvailableItems] Found ${items.length} raw items, fetching users & categories...`,
    );

    // Fetch all users (with error handling)
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('id, full_name, whatsapp_number, campus');

    if (usersError) {
      console.error('[fetchAvailableItems] Users fetch failed:', usersError);
    }

    // Fetch all categories (with error handling)
    const { data: categories, error: categoriesError } = await supabase
      .from('categories')
      .select('id, name');

    if (categoriesError) {
      console.error('[fetchAvailableItems] Categories fetch failed:', categoriesError);
    }

    // Map users and categories by ID for quick lookup
    const usersMap = new Map(users?.map((u) => [u.id, u]) ?? []);
    const categoriesMap = new Map(categories?.map((c) => [c.id, c]) ?? []);

    // Combine the data — use fallbacks instead of skipping
    const result: MarketplaceItemDetails[] = items
      .map((item: any) => {
        const user = usersMap.get(item.seller_id);
        const category = categoriesMap.get(item.category_id);

        if (campusFilter && user?.campus !== campusFilter) {
          return null;
        }

        return {
          id: item.id,
          seller_id: item.seller_id,
          category_id: item.category_id,
          title: item.title,
          description: item.description,
          price: item.price,
          image_url: item.image_url,
          status: item.status,
          created_at: item.created_at,
          seller_full_name: user?.full_name || 'Unknown',
          seller_whatsapp_number: user?.whatsapp_number || '',
          seller_campus: user?.campus || '',
          category_name: category?.name || 'Other',
        };
      })
      .filter((item): item is MarketplaceItemDetails => item !== null);

    console.log(`[fetchAvailableItems] Returning ${result.length} items`);
    return result;
  } catch (error) {
    console.error('[fetchAvailableItems] Unexpected error:', error);
    return [];
  }
}

export async function fetchFirstUserId(): Promise<string> {
  const client = supabase;
  if (!client) throw new Error('Supabase client unavailable');

  const { data, error } = await client
    .from('users')
    .select('id')
    .order('id', { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch first user ID: ${error.message}`);
  }

  if (!data?.id) {
    throw new Error('No users found to assign as seller.');
  }

  return data.id;
}

export async function fetchFirstCategoryId(): Promise<string> {
  const client = supabase;
  if (!client) throw new Error('Supabase client unavailable');

  const { data, error } = await client
    .from('categories')
    .select('id')
    .order('id', { ascending: true })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(`Failed to fetch first category ID: ${error.message}`);
  }

  if (!data?.id) {
    throw new Error('No categories found to assign to item.');
  }

  return data.id;
}

export async function createNewItem(
  itemData: Omit<Item, 'id' | 'created_at'>,
): Promise<Item> {
  if (!supabase) {
    const message = '[createNewItem] Supabase client unavailable due to missing env vars.';
    console.error(message);
    throw new Error(message);
  }

  try {
    const { data, error } = await supabase.from('items').insert(itemData).select('*').single();

    if (error) {
      console.error('[createNewItem] Supabase insert failed:', {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      throw new Error(`Failed to create item: ${error.message}`);
    }

    if (!data) {
      const message = 'Supabase insert succeeded but returned no data.';
      console.error('[createNewItem] ' + message);
      throw new Error(message);
    }

    return data as Item;
  } catch (error) {
    console.error('[createNewItem] Unexpected error:', error);
    throw error;
  }
}

