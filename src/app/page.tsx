import Image from 'next/image'
import { Metadata } from 'next'
import CtaButton from './components/CtaButton'

export const metadata: Metadata = {
  title: 'Bếp Cuốn Đà Nẵng - MICHELIN Selected Vietnamese Restaurant',
  description: 'Experience authentic Vietnamese cuisine at our MICHELIN Selected restaurant in Da Nang. Specializing in traditional Bánh Cuốn and regional delicacies.',
}

// Static Site Generation (SSG) for maximum performance
export default function HomePage() {
  return (
    <main className="min-h-screen pt-19">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-charcoal-base">
          <Image
            src="/images/hero-banh-cuon.png"
            alt="Authentic Vietnamese Bánh Cuốn"
            fill
            priority
            className="object-cover opacity-60"
            sizes="100vw"
            quality={90}
          />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-fade-in">
          <div className="mb-6">
            <span className="inline-block bg-saffron-gold text-charcoal-base text-sm font-semibold px-4 py-2 rounded-full">
              MICHELIN Selected
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-light-neutral mb-6 leading-tight">
            Bếp Cuốn Đà Nẵng
          </h1>
          <p className="text-xl md:text-2xl text-light-neutral/90 mb-10 max-w-3xl mx-auto">
            Where tradition meets excellence. Authentic Vietnamese cuisine crafted with passion in the heart of Da Nang.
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
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-light-neutral" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
            <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* About Section */}
      <section className="py-20 px-4 bg-light-neutral">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1 animate-slide-up">
              <h2 className="text-4xl font-bold text-charcoal-base mb-6">
                A Culinary Heritage
              </h2>
              <p className="text-lg text-charcoal-base/80 mb-4 leading-relaxed">
                At Bếp Cuốn Đà Nẵng, we honor the rich culinary traditions of Central Vietnam. Our specialty, Bánh Cuốn, represents generations of craftsmanship — delicate rice sheets rolled with precision and served with love.
              </p>
              <p className="text-lg text-charcoal-base/80 mb-6 leading-relaxed">
                Recognized by the MICHELIN Guide, we continue to serve authentic flavors that transport you to the streets of Da Nang with every bite.
              </p>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-saffron-gold mb-1">10+</div>
                  <div className="text-sm text-charcoal-base/70">Years</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-saffron-gold mb-1">50+</div>
                  <div className="text-sm text-charcoal-base/70">Dishes</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-md">
                  <div className="text-3xl font-bold text-saffron-gold mb-1">1★</div>
                  <div className="text-sm text-charcoal-base/70">MICHELIN</div>
                </div>
              </div>
            </div>
            <div className="order-1 md:order-2 relative h-96 md:h-full min-h-[400px] bg-charcoal-base rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/images/restaurant-interior.jpg"
                alt="Bếp Cuốn Đà Nẵng restaurant interior"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Signature Dishes Preview */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-charcoal-base mb-4">
              Signature Creations
            </h2>
            <p className="text-lg text-charcoal-base/70 max-w-2xl mx-auto">
              Discover our most beloved dishes, each crafted with authentic ingredients and traditional techniques
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Bánh Cuốn Đặc Biệt',
                description: 'Our signature steamed rice rolls with premium ingredients',
                image: '/images/signature-banh-cuon.png'
              },
              {
                name: 'Nem Lụi',
                description: 'Grilled pork skewers wrapped in rice paper perfection',
                image: '/images/signature-nem-lui.png'
              },
              {
                name: 'Gà Nướng Sả',
                description: 'Lemongrass grilled chicken with aromatic herbs',
                image: '/images/signature-ga-nuong.png'
              }
            ].map((dish, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative h-80 bg-charcoal-base rounded-lg overflow-hidden mb-4 shadow-lg group-hover:shadow-2xl transition-shadow duration-300">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>
                <h3 className="text-xl font-semibold text-charcoal-base mb-2">
                  {dish.name}
                </h3>
                <p className="text-charcoal-base/70">
                  {dish.description}
                </p>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <CtaButton href="/menu" variant="secondary">
              View Full Menu
            </CtaButton>
          </div>
        </div>
      </section>

      {/* Location & Hours */}
       <section className="py-20 px-4 bg-charcoal-base text-light-neutral">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold mb-6">Visit Us</h2>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-saffron-gold flex-shrink-0 mt-1" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                    <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                  </svg>
                  <div>
                    <p className="font-semibold mb-1">Address</p>
                    <p className="text-light-neutral/80">31-33 Trần Bạch Đằng, Sơn Trà<br/>Da Nang, Vietnam</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-saffron-gold flex-shrink-0 mt-1" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                  </svg>
                  <div>
                    <p className="font-semibold mb-1">Phone</p>
                    <a href="tel:+84702689989" className="text-light-neutral/80 hover:text-saffron-gold transition-colors">
                      +84 702 689 989
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <svg className="w-6 h-6 text-saffron-gold flex-shrink-0 mt-1" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                  <div>
                    <p className="font-semibold mb-1">Opening Hours</p>
                    <p className="text-light-neutral/80">Monday - Sunday<br/>10:30 AM - 9:00 PM</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative h-96 bg-light-neutral/10 rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.0486699804444!2d108.24456087587615!3d16.06195103989577!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x314219c8b6e644cf%3A0x3e7b5f3a8b8b8b8b!2zMzEtMzMgVHLhuqduIELhuqFjaCDEkOG6sW5nLCBUaMOgY2ggVGjhuq1uZywgU8ahbiBUcsOgLCDEkMOgIE7hurVuZyA1NTAwMDAsIFZpZXRuYW0!5e0!3m2!1sen!2s!4v1234567890123!5m2!1sen!2s"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Bếp Cuốn Đà Nẵng Location"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-saffron-gold">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-charcoal-base mb-6">
            Experience Vietnamese Excellence
          </h2>
          <p className="text-xl text-charcoal-base/80 mb-10">
            Join us for an unforgettable culinary journey through the flavors of Central Vietnam
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <CtaButton href="/order" variant="primary">
              Order Now
            </CtaButton>
            <CtaButton href="/reserve" variant="secondary" className="bg-charcoal-base hover:bg-charcoal-base/90 text-light-neutral">
              Make a Reservation
            </CtaButton>
          </div>
        </div>
      </section>
    </main>
  )
}