export interface User {
  id: string
  full_name: string
  email: string
  campus: string
  whatsapp_number: string
}

export interface Category {
  id: string
  name: string
}

export interface Item {
  id: string
  seller_id: string
  category_id: string
  title: string
  description: string
  price: number
  image_url: string | null
  status: 'available' | 'reserved' | 'sold' | 'removed'
  created_at: string
}

export type MarketplaceItemDetails = Item & {
  seller_full_name: User['full_name']
  seller_whatsapp_number: User['whatsapp_number']
  seller_campus: User['campus']
  category_name: Category['name']
}
