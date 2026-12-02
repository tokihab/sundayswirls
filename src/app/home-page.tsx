'use client'

import { useState, useCallback } from 'react'
import { Navbar } from '@/features/navigation/components/Navbar'
import { Footer } from '@/features/navigation/components/Footer'
import { HeroSection } from '@/features/home/components/HeroSection'
import { BrandStory } from '@/features/home/components/BrandStory'
import { FeaturedProducts } from '@/features/home/components/FeaturedProducts'
import { OurRoaster } from '@/features/home/components/OurRoaster'
import { ReviewsSection } from '@/features/home/components/ReviewsSection'
import { MenuSection } from '@/features/menu/components/MenuSection'
import { CombosSection } from '@/features/combos/components/CombosSection'
import { CartDrawer } from '@/features/cart/components/CartDrawer'
import { CartPage } from '@/features/cart/components/CartPage'
import { DeliveryDatePicker } from '@/features/cart/components/DeliveryDatePicker'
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
    deliveryDate,
    setDeliveryDate,
    addProduct,
    addCombo,
    removeItem,
    updateQuantity,
    clearCart,
  } = useCart()

  const [isCartOpen, setIsCartOpen] = useState(false)
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false)
  // Queue a pending action to run after date selection
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)

  /**
   * When adding an item, if no delivery date is set yet, open the date picker first.
   * After date confirmation the pending action is run automatically.
   */
  const withDateCheck = useCallback(
    (action: () => void) => {
      if (!deliveryDate) {
        setPendingAction(() => action)
        setIsDatePickerOpen(true)
      } else {
        action()
        setIsCartOpen(true)
      }
    },
    [deliveryDate],
  )

  const handleDateConfirm = useCallback(
    (date: string) => {
      setDeliveryDate(date)
      if (pendingAction) {
        pendingAction()
        setPendingAction(null)
        setIsCartOpen(true)
      }
    },
    [pendingAction, setDeliveryDate],
  )

  const handleAddProduct = useCallback(
    (productOrId: Product | string) => {
      const product =
        typeof productOrId === 'string' ? getProductById(productOrId) : productOrId
      if (!product) return
      withDateCheck(() => addProduct(product))
    },
    [addProduct, withDateCheck],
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
      withDateCheck(() =>
        addCombo(comboId, comboName, basePriceInCents, surchargeInCents, selections, totalRolls, image),
      )
    },
    [addCombo, withDateCheck],
  )

  return (
    <>
      <Navbar cartItemCount={itemCount} onCartClick={() => setIsCartOpen(true)} />

      <main>
        <HeroSection />
        <BrandStory />
        <OurRoaster onAddToCart={(id: string) => handleAddProduct(id)} />
        <MenuSection onAddToCart={(product: Product) => handleAddProduct(product)} />
        <CombosSection onAddCombo={handleAddCombo} />
        <OrderInfoSection />
        <ReviewsSection />
        <SocialSection />

        {items.length > 0 && (
          <section className="py-section-md lg:py-section-lg">
            <CartPage
              items={items}
              summary={summary}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
              onClearCart={clearCart}
              onChangeDateClick={() => setIsDatePickerOpen(true)}
            />
          </section>
        )}
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={items}
        summary={summary}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
      />

      <DeliveryDatePicker
        isOpen={isDatePickerOpen}
        onClose={() => { setIsDatePickerOpen(false); setPendingAction(null) }}
        onConfirm={handleDateConfirm}
        currentDate={deliveryDate}
      />
    </>
  )
}
