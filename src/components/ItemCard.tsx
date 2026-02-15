import type { MarketplaceItemDetails } from '../types/index'

type ItemCardProps = {
  item: MarketplaceItemDetails
}

const kesFormatter = new Intl.NumberFormat('en-KE', {
  style: 'currency',
  currency: 'KES',
  minimumFractionDigits: 2,
})

function toWhatsappNumber(rawNumber: string): string {
  return rawNumber.replace(/[^\d]/g, '')
}

function ItemCard({ item }: ItemCardProps) {
  const {
    title,
    price,
    image_url,
    seller_campus,
    seller_whatsapp_number,
  } = item

  const formattedPrice = kesFormatter.format(price)
  const whatsappNumber = toWhatsappNumber(seller_whatsapp_number)
  const whatsappMessage = `Hi, I am interested in your ${title} listed for KES ${price}.`
  const whatsappHref = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`

  return (
    <article className="flex h-full w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="aspect-[4/3] w-full bg-slate-100">
        {image_url ? (
          <img src={image_url} alt={title} className="h-full w-full object-cover" loading="lazy" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-sm text-slate-500">
            No image available
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-5">
        <div className="space-y-2">
          <h3 className="line-clamp-2 text-lg font-bold text-slate-900">{title}</h3>
          <p className="text-base font-semibold text-slate-800">{formattedPrice}</p>
          <span className="inline-flex w-fit rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {seller_campus}
          </span>
        </div>

        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="mt-auto inline-flex w-full items-center justify-center rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        >
          Buy via WhatsApp
        </a>
      </div>
    </article>
  )
}

export default ItemCard
