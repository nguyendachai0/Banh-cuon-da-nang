import Image from 'next/image'
import { Metadata } from 'next'
import CtaButton from '../components/CtaButton'

export const metadata: Metadata = {
  title: 'Menu - Bếp Cuốn Đà Nẵng',
  description: 'Explore our authentic Vietnamese menu featuring traditional dishes and modern interpretations',
}

// Define TypeScript interfaces for type safety
interface MenuItem {
  id: string
  name: string
  nameVi: string
  description: string
  price: number
  category: string
  image: string
  featured: boolean
}

interface MenuData {
  categories: string[]
  items: MenuItem[]
}

// ISR with 6-hour revalidation as mandated
async function getMenuData(): Promise<MenuData> {
  // In production, this would fetch from your CMS or database
  // For now, simulating with a fetch that would connect to your API
  const res = await fetch('https://api.bepcuondanang.com/menu', {
    next: { revalidate: 21600 } // 6 hours in seconds
  }).catch(() => null)

  if (res && res.ok) {
    return res.json()
  }

  // Fallback data for demonstration
  return {
    categories: ['Signature Rolls', 'Appetizers', 'Main Courses', 'Desserts', 'Beverages'],
    items: [
      {
        id: '1',
        name: 'Bánh Cuốn Special',
        nameVi: 'Bánh Cuốn Đặc Biệt',
        description: 'Delicate steamed rice rolls filled with seasoned pork and wood ear mushrooms, served with fresh herbs and nuoc cham',
        price: 85000,
        category: 'Signature Rolls',
        image: '/images/menu/signature-banh-cuon.png',
        featured: true
      },
      {
        id: '2',
        name: 'Grilled Pork Spring Rolls',
        nameVi: 'Nem Lụi',
        description: 'Grilled minced pork skewers wrapped in rice paper with fresh vegetables and aromatic herbs',
        price: 95000,
        category: 'Signature Rolls',
        image: '/images/menu/signature-nem-lui.png',
        featured: true
      },
      {
        id: '3',
        name: 'Fresh Spring Rolls',
        nameVi: 'Gỏi Cuốn',
        description: 'Rice paper rolls filled with shrimp, pork, vermicelli, and fresh herbs',
        price: 75000,
        category: 'Appetizers',
        image: '/images/menu/signature-ga-nuong.png',
        featured: false
      },
      {
        id: '4',
        name: 'Grilled Lemongrass Chicken',
        nameVi: 'Gà Nướng Sả',
        description: 'Tender chicken marinated in lemongrass and spices, grilled to perfection',
        price: 125000,
        category: 'Main Courses',
        image: '/images/menu/signature-ga-nuong.png',
        featured: true
      },
      {
        id: '5',
        name: 'Coconut Pandan Cake',
        nameVi: 'Bánh Dừa Lá Dứa',
        description: 'Traditional Vietnamese dessert with layers of pandan and coconut',
        price: 45000,
        category: 'Desserts',
        image: '/images/menu/banh-dua.jpg',
        featured: false
      },
      {
        id: '6',
        name: 'Vietnamese Iced Coffee',
        nameVi: 'Cà Phê Sữa Đá',
        description: 'Strong Vietnamese coffee with condensed milk over ice',
        price: 35000,
        category: 'Beverages',
        image: '/images/menu/ca-phe.jpg',
        featured: false
      }
    ]
  }
}

// Server Component with ISR
export default async function MenuPage() {
  const menuData = await getMenuData()

  return (
    <main className="min-h-screen pt-19">
      {/* Hero Section */}
      <section className="bg-charcoal-base text-light-neutral py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Thực Đơn | Our Menu
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Authentic Vietnamese flavors crafted with passion and tradition
          </p>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-12 px-4 bg-light-neutral">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-2 text-charcoal-base">
            Signature Dishes
          </h2>
          <p className="text-center text-charcoal-base/70 mb-8">
            Our most beloved creations
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {menuData.items.filter(item => item.featured).map((item) => (
              <article 
                key={item.id}
                className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
                itemScope 
                itemType="http://schema.org/MenuItem"
              >
                <div className="relative h-64 bg-charcoal-base">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    itemProp="image"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-1 text-charcoal-base" itemProp="name">
                    {item.name}
                  </h3>
                  <p className="text-sm text-saffron-gold mb-2 font-medium">
                    {item.nameVi}
                  </p>
                  <p className="text-charcoal-base/80 mb-4 text-sm leading-relaxed" itemProp="description">
                    {item.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-bold text-charcoal-base" itemProp="offers" itemScope itemType="http://schema.org/Offer">
                      <span itemProp="price">{item.price.toLocaleString('vi-VN')}</span>
                      <span itemProp="priceCurrency" content="VND"> đ</span>
                    </span>
                    <span className="text-xs text-charcoal-base/60 bg-saffron-gold/20 px-3 py-1 rounded-full">
                      {item.category}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Full Menu by Categories */}
      <section className="py-12 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          {menuData.categories.map((category) => {
            const categoryItems = menuData.items.filter(item => item.category === category)
            if (categoryItems.length === 0) return null

            return (
              <div key={category} className="mb-12">
                <h2 className="text-2xl font-bold mb-6 text-charcoal-base border-b-2 border-saffron-gold pb-2">
                  {category}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {categoryItems.map((item) => (
                    <article 
                      key={item.id}
                      className="flex gap-4 p-4 rounded-lg hover:bg-light-neutral/50 transition-colors"
                      itemScope 
                      itemType="http://schema.org/MenuItem"
                    >
                      <div className="relative w-24 h-24 flex-shrink-0 bg-charcoal-base rounded-lg overflow-hidden">
                        <Image
                          src={item.image}
                          alt={item.name}
                          fill
                          className="object-cover"
                          sizes="96px"
                          itemProp="image"
                        />
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-semibold text-charcoal-base" itemProp="name">
                          {item.name}
                        </h3>
                        <p className="text-xs text-saffron-gold mb-1">{item.nameVi}</p>
                        <p className="text-sm text-charcoal-base/70 mb-2" itemProp="description">
                          {item.description}
                        </p>
                        <span className="font-bold text-charcoal-base" itemProp="offers" itemScope itemType="http://schema.org/Offer">
                          <span itemProp="price">{item.price.toLocaleString('vi-VN')}</span>
                          <span itemProp="priceCurrency" content="VND"> đ</span>
                        </span>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-charcoal-base text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-light-neutral mb-4">
            Ready to Experience Authentic Vietnamese Cuisine?
          </h2>
          <p className="text-light-neutral/80 mb-8">
            Order online for delivery or reserve your table today
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CtaButton href="/order" variant="primary">
              Order Online
            </CtaButton>
            <CtaButton href="/reserve" variant="secondary">
              Reserve a Table
            </CtaButton>
          </div>
        </div>
      </section>
    </main>
  )
}

// Enable ISR
export const revalidate = 21600 // 6 hours