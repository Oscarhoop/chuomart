import { supabase } from '../lib/supabase';
import type { Item } from '../types';

export async function createNewItem(item: Omit<Item, 'id' | 'created_at'>) {
  const { data, error } = await supabase
    .from('items')
    .insert([item])
    .select()
    .single();

  if (error) throw error;
  return data;
}

// Helper to get the first category ID available in your database
export async function fetchFirstCategoryId() {
  const { data, error } = await supabase
    .from('categories')
    .select('id')
    .limit(1)
    .single();

  if (error) throw error;
  return data.id;
}