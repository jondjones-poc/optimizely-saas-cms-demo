'use client'

/**
 * Product Card (Graph type: ProductHero)
 *
 * CMS display name: "Product Card"
 * Connected-content fields from external Product:
 *   Product.name -> name
 *   Product.image_url -> image_url
 */

import { AnimatePresence, motion } from 'framer-motion'

interface ProductCardProps {
  /** Mapped from connected Product.name */
  name?: string | null
  /** Mapped from connected Product.image_url */
  image_url?: string | null
  /** Optional alternate CMS title field */
  ProductName?: string | null
  _metadata?: {
    key?: string
    displayName?: string
  }
  _componentKey?: string
  _gridDisplayName?: string
  isPreview?: boolean
  contextMode?: string | null
}

export default function ProductCard({
  name,
  image_url,
  ProductName,
  _metadata,
  isPreview = false,
  contextMode = null,
}: ProductCardProps) {
  const productName = (name || ProductName || '').trim()
  const imageUrl = (image_url || '').trim()
  const heading = productName || _metadata?.displayName || 'Product'

  return (
    <section className="relative w-full overflow-hidden bg-white dark:bg-dark-primary">
      <div className="grid min-h-[min(70vh,620px)] w-full grid-cols-1 md:grid-cols-2">
        {/* Image plane — soft fade in / out when the product image changes */}
        <div
          className="relative aspect-[4/3] overflow-hidden bg-[#f3f1ee] dark:bg-dark-secondary md:aspect-auto md:min-h-full"
          {...(contextMode === 'edit' && { 'data-epi-edit': 'image_url' })}
        >
          <AnimatePresence mode="wait">
            {imageUrl ? (
              <motion.img
                key={imageUrl}
                src={imageUrl}
                alt={heading}
                initial={{ opacity: 0, scale: 1.03 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.01 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <motion.div
                key="product-image-empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex items-center justify-center px-8 text-center"
              >
                <p className="text-sm tracking-wide text-phamily-gray dark:text-dark-text-secondary">
                  {isPreview || contextMode === 'edit'
                    ? 'Connect a Product so Image Url is populated.'
                    : 'Product image unavailable.'}
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Soft edge wash into the copy column */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 right-0 hidden w-16 bg-gradient-to-r from-transparent to-white dark:to-dark-primary md:block"
          />
        </div>

        {/* Editorial copy */}
        <div className="relative flex items-center bg-white px-8 py-14 sm:px-12 lg:px-16 xl:px-20 dark:bg-dark-primary">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.22em] text-[#9a6b4f] dark:text-[#c4a07a]">
              Featured product
            </p>
            <h2
              className="font-display text-[2.15rem] font-semibold leading-[1.15] tracking-tight text-[#1c1c1c] sm:text-4xl md:text-5xl lg:text-[3.25rem] dark:text-dark-text"
              {...(contextMode === 'edit' && { 'data-epi-edit': 'name' })}
            >
              {heading}
            </h2>
            {!productName && (isPreview || contextMode === 'edit') && (
              <p className="mt-4 text-sm text-phamily-gray dark:text-dark-text-secondary">
                Connect a Product so Name is populated from the external catalog.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
