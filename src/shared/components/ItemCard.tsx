import { MapPin, MessageCircle } from 'lucide-react';
import type { MarketplaceItemDetails } from '../../types';

interface ItemCardProps {
  item: MarketplaceItemDetails;
}

export default function ItemCard({ item }: ItemCardProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handleWhatsAppClick = () => {
    // Guard against missing contact information
    if (!item.seller_whatsapp_number) {
      // Simple user feedback; could be replaced with a toast system
      window.alert('This seller has not provided a WhatsApp contact yet.');
      return;
    }

    const message = encodeURIComponent(
      `Hi! I'm interested in "${item.title}" listed on ChuoMart for ${formatPrice(item.price)}`,
    );
    // Convert 07xxx to 254xxx for WhatsApp international format
    let phone = item.seller_whatsapp_number || '';
    if (phone.startsWith('0')) {
      phone = '254' + phone.substring(1);
    }
    if (!phone) {
      window.alert('This seller has not provided a valid WhatsApp contact.');
      return;
    }
    const whatsappUrl = `https://wa.me/${phone}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="group border rounded-lg overflow-hidden bg-card hover:shadow-lg transition-shadow duration-300">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        {item.image_url ? (
          <img
            src={item.image_url}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <svg
              className="h-16 w-16 text-muted-foreground/30"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}

        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <span className="inline-flex items-center rounded-full bg-primary/90 px-2.5 py-0.5 text-xs font-medium text-primary-foreground">
            {item.category_name}
          </span>
        </div>

        {/* Campus Badge */}
        <div className="absolute top-2 right-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-background/90 px-2.5 py-0.5 text-xs font-medium text-foreground">
            <MapPin className="h-3 w-3" />
            {item.seller_campus}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {item.title}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1">{item.description}</p>
        </div>

        {/* Seller */}
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-primary/10 text-primary text-xs font-semibold">
            {item.seller_full_name?.charAt(0)?.toUpperCase() || '?'}
          </div>
          <span className="text-xs text-muted-foreground">
            {item.seller_full_name || 'Anonymous'}
          </span>
        </div>

        {/* Price + Action */}
        <div className="flex items-center justify-between pt-2 border-t">
          <span className="text-lg font-bold text-primary">{formatPrice(item.price)}</span>
          <button
            onClick={handleWhatsAppClick}
            className="inline-flex items-center gap-1.5 rounded-md bg-primary text-primary-foreground hover:bg-primary/90 h-8 px-3 text-xs font-medium transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            Chat
          </button>
        </div>
      </div>
    </div>
  );
}

