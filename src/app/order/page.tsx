'use client'

import { useState } from 'react'
import Image from 'next/image'

interface MenuItem {
  id: string
  name: string
  nameVi: string
  description: string
  price: number
  category: string
  image: string
}

interface CartItem extends MenuItem {
  quantity: number
}

const menuItems: MenuItem[] = [
  {
    id: '1',
    name: 'Bánh Cuốn Special',
    nameVi: 'Bánh Cuốn Đặc Biệt',
    description: 'Delicate steamed rice rolls with seasoned pork and wood ear mushrooms',
    price: 85000,
    category: 'Signature Rolls',
    image: '/images/menu/signature-banh-cuon.png'
  },
  {
    id: '2',
    name: 'Grilled Pork Spring Rolls',
    nameVi: 'Nem Lụi',
    description: 'Grilled minced pork skewers wrapped in rice paper',
    price: 95000,
    category: 'Signature Rolls',
    image: '/images/menu/signature-nem-lui.png'
  },
  {
    id: '3',
    name: 'Fresh Spring Rolls',
    nameVi: 'Gỏi Cuốn',
    description: 'Rice paper rolls with shrimp, pork, and fresh herbs',
    price: 75000,
    category: 'Appetizers',
    image: '/images/menu/goi-cuon.png'
  },
  {
    id: '4',
    name: 'Grilled Lemongrass Chicken',
    nameVi: 'Gà Nướng Sả',
    description: 'Tender chicken marinated in lemongrass and spices',
    price: 125000,
    category: 'Main Courses',
    image: '/images/menu/signature-ga-nuong.png'
  },
  {
    id: '5',
    name: 'Coconut Pandan Cake',
    nameVi: 'Bánh Dừa Lá Dứa',
    description: 'Traditional Vietnamese dessert with coconut and pandan',
    price: 45000,
    category: 'Desserts',
    image: '/images/menu/banh-dua.jpg'
  },
  {
    id: '6',
    name: 'Vietnamese Iced Coffee',
    nameVi: 'Cà Phê Sữa Đá',
    description: 'Strong Vietnamese coffee with condensed milk over ice',
    price: 35000,
    category: 'Beverages',
    image: '/images/menu/ca-phe.jpg'
  }
]

export default function OrderPage() {
  const [cart, setCart] = useState<CartItem[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [showCart, setShowCart] = useState(false)
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    address: '',
    email: '',
    notes: ''
  })
  const [deliveryMethod, setDeliveryMethod] = useState<'delivery' | 'pickup'>('delivery')
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | 'momo' | 'zalopay'>('cash')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [orderStatus, setOrderStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const categories = ['All', ...Array.from(new Set(menuItems.map(item => item.category)))]
  const filteredItems = selectedCategory === 'All' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory)

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id)
      if (existing) {
        return prev.map(c =>
          c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c
        )
      }
      return [...prev, { ...item, quantity: 1 }]
    })
  }

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) return removeFromCart(id)
    setCart(prev => prev.map(i => (i.id === id ? { ...i, quantity } : i)))
  }

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)
  const deliveryFee = deliveryMethod === 'delivery' ? 20000 : 0
  const finalTotal = total + deliveryFee

  const handleSubmit = async () => {
    if (cart.length === 0) return alert('Your cart is empty.')
    if (!customerInfo.name || !customerInfo.phone) return alert('Please fill all required fields.')

    setIsSubmitting(true)
    setOrderStatus('idle')

    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          customerInfo,
          deliveryMethod,
          paymentMethod,
          total: finalTotal
        })
      })
      const data = await res.json()
      if (res.ok && data.success) {
        setOrderStatus('success')
        setCart([])
        setCustomerInfo({ name: '', phone: '', address: '', email: '', notes: '' })
      } else setOrderStatus('error')
    } catch {
      setOrderStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen pt-19 bg-light-neutral">
      {/* Header */}
      <section className="bg-charcoal-base text-light-neutral py-10 px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold mb-2">Order Online</h1>
        <p className="opacity-90 text-sm md:text-lg">
          Fresh Vietnamese cuisine delivered to your door
        </p>
      </section>

      {/* Main Layout */}
    <section className="max-w-7xl mx-auto px-4 py-8 grid gap-8 lg:grid-cols-[2fr_1fr]">
  {/* Menu Section */}
  <div className="min-w-0">
    {/* Category Tabs */}
  <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar min-w-0">
    {categories.map(c => (
      <button
        key={c}
        onClick={() => setSelectedCategory(c)}
        className={`px-4 py-2 text-sm md:text-base rounded-full font-semibold whitespace-nowrap transition ${
          selectedCategory === c
            ? 'bg-saffron-gold text-charcoal-base'
            : 'bg-white text-charcoal-base hover:bg-saffron-gold/20'
        }`}
      >
        {c}
      </button>
    ))}
  </div>

    {/* Menu Grid */}
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-5">
      {filteredItems.map(i => (
        <div
          key={i.id}
          className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden flex flex-col transition"
        >
          <div className="relative h-40 sm:h-48">
            <Image src={i.image} alt={i.name} fill className="object-cover" />
          </div>
          <div className="p-4 flex flex-col justify-between flex-grow">
            <div>
              <h3 className="font-semibold text-base text-charcoal-base">{i.name}</h3>
              <p className="text-xs text-saffron-gold mb-1">{i.nameVi}</p>
              <p className="text-sm text-charcoal-base/70 mb-3">{i.description}</p>
            </div>
            <div className="flex items-center justify-between mt-auto">
              <span className="font-bold text-charcoal-base">
                {i.price.toLocaleString('vi-VN')} đ
              </span>
              <button
                onClick={() => addToCart(i)}
                className="text-sm bg-accent-red text-white px-3 py-1.5 rounded-md hover:bg-accent-red/90"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
</div>

  {/* Cart */}
  <div>
    <div className="sticky top-24 bg-white rounded-xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-charcoal-base">Your Cart</h2>
        <span className="bg-saffron-gold text-charcoal-base px-3 py-1 rounded-full text-sm font-semibold">
          {cart.length} items
        </span>
      </div>

      {cart.length === 0 ? (
        <p className="text-center text-charcoal-base/60 py-10 text-sm">
          No items yet
        </p>
      ) : (
        <>
          <div className="space-y-4 mb-4 max-h-64 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.id} className="flex gap-3 border-b pb-3 border-charcoal-base/10">
                <div className="relative w-14 h-14 rounded overflow-hidden">
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
                <div className="flex-grow text-sm">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-xs text-charcoal-base/60">
                    {item.price.toLocaleString('vi-VN')} đ
                  </p>
                  <div className="flex items-center mt-1">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2 rounded bg-charcoal-base/10"
                    >
                      -
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2 rounded bg-charcoal-base/10"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="ml-auto text-xs text-accent-red"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-charcoal-base/10 pt-3 text-sm">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold">{total.toLocaleString('vi-VN')} đ</span>
            </div>
            <div className="flex justify-between">
              <span>Delivery</span>
              <span className="font-semibold">{deliveryFee.toLocaleString('vi-VN')} đ</span>
            </div>
            <div className="flex justify-between font-bold text-base border-t pt-2 mt-2">
              <span>Total</span>
              <span className="text-saffron-gold">{finalTotal.toLocaleString('vi-VN')} đ</span>
            </div>
          </div>

          <button
            onClick={() => setShowCart(true)}
            className="w-full mt-4 bg-accent-red text-white py-3 rounded-lg hover:bg-accent-red/90 font-semibold"
          >
            Checkout
          </button>
        </>
      )}
    </div>
  </div>
</section>


      {/* Checkout Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-3 z-50 overflow-y-auto">
          <div className="bg-white rounded-lg max-w-lg w-full my-8 p-5">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-bold text-charcoal-base">Checkout</h2>
              <button onClick={() => setShowCart(false)} className="text-charcoal-base/60 hover:text-charcoal-base">
                ✕
              </button>
            </div>

            {orderStatus === 'success' && (
              <div className="bg-green-100 text-green-800 text-sm p-3 rounded mb-4">
                Order placed! We&apos;ll contact you soon.
              </div>
            )}
            {orderStatus === 'error' && (
              <div className="bg-red-100 text-red-800 text-sm p-3 rounded mb-4">
                Failed to send order. Try again.
              </div>
            )}

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Full Name *"
                value={customerInfo.name}
                onChange={e => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-saffron-gold"
              />
              <input
                type="tel"
                placeholder="Phone *"
                value={customerInfo.phone}
                onChange={e => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-saffron-gold"
              />
              {deliveryMethod === 'delivery' && (
                <input
                  type="text"
                  placeholder="Address *"
                  value={customerInfo.address}
                  onChange={e => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-saffron-gold"
                />
              )}
              <textarea
                placeholder="Notes (optional)"
                rows={3}
                value={customerInfo.notes}
                onChange={e => setCustomerInfo({ ...customerInfo, notes: e.target.value })}
                className="w-full border px-3 py-2 rounded focus:ring-2 focus:ring-saffron-gold"
              />

              <button
                onClick={handleSubmit}
                disabled={isSubmitting}
                className="w-full bg-accent-red text-white py-3 rounded-lg hover:bg-accent-red/90 font-semibold disabled:opacity-50"
              >
                {isSubmitting ? 'Placing...' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
