'use client'

import { useState, useCallback } from 'react'
import { Navbar } from '@/features/navigation/components/Navbar'
import { Footer } from '@/features/navigation/components/Footer'
import { HeroSection } from '@/features/home/components/HeroSection'
import { BrandStory } from '@/features/home/components/BrandStory'
import { FeaturedProducts } from '@/features/home/components/FeaturedProducts'
import { ReviewsSection } from '@/features/home/components/ReviewsSection'
import { MenuSection } from '@/features/menu/components/MenuSection'
import { CombosSection } from '@/features/combos/components/CombosSection'
import { CartDrawer } from '@/features/cart/components/CartDrawer'
import { CartPage } from '@/features/cart/components/CartPage'
import { SocialSection } from '@/features/social/components/SocialSection'
import { OrderInfoSection } from '@/features/ordering/components/OrderInfoSection'
import { useCart } from '@/features/cart/hooks/use-cart'
import { getProductById } from '@/features/menu/data/products'
import type { Product } from '@/features/menu/types/product.types'
import type { ComboSlotSelection } from '@/features/combos/types/combo.types'

export default function HomePage() {
  const {
    items,
    summary,
    itemCount,
    addProduct,
    addCombo,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart()

  const [isCartOpen, setIsCartOpen] = useState(false)

  const handleAddProduct = useCallback(
    (productOrId: Product | string) => {
      const product =
        typeof productOrId === 'string'
          ? getProductById(productOrId)
          : productOrId
      if (product) {
        addProduct(product)
        setIsCartOpen(true)
      }
    },
    [addProduct],
  )

  const handleAddCombo = useCallback(
    (
      comboId: string,
      comboName: string,
      basePriceInCents: number,
      surchargeInCents: number,
      selections: ComboSlotSelection[],
      totalRolls: number,
      image: string | null,
    ) => {
      addCombo(
        comboId,
        comboName,
        basePriceInCents,
        surchargeInCents,
        selections,
        totalRolls,
        image,
      )
      setIsCartOpen(true)
    },
    [addCombo],
  )

  return (
    <>
      <Navbar
        cartItemCount={itemCount}
        onCartClick={() => setIsCartOpen(true)}
      />

      <main>
        <HeroSection />
        <BrandStory />
        <FeaturedProducts onAddToCart={(id: string) => handleAddProduct(id)} />

        <MenuSection onAddToCart={(product: Product) => handleAddProduct(product)} />
        <CombosSection onAddCombo={handleAddCombo} />

        <OrderInfoSection />
        <ReviewsSection />
        <SocialSection />

        {/* Cart / Order Summary Section */}
        {items.length > 0 && (
          <section id="cart" className="py-section-md lg:py-section-lg">
            <div className="section-wrap">
              <CartPage
                items={items}
                summary={summary}
                onUpdateQuantity={updateQuantity}
                onRemoveItem={removeItem}
                onClearCart={clearCart}
              />
            </div>
          </section>
        )}
      </main>

      <Footer />

      {/* Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        summary={summary}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />
    </>
  )
}
