import { CartProvider } from '@/features/cart/hooks/use-cart'
import HomePage from './home-page'

export default function Page() {
  return (
    <CartProvider>
      <HomePage />
    </CartProvider>
  )
}
