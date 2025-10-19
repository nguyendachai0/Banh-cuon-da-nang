import Link from 'next/link'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-charcoal-base text-light-neutral">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-saffron-gold rounded-full flex items-center justify-center">
                <span className="text-charcoal-base font-bold text-xl">BC</span>
              </div>
              <div>
                <div className="text-light-neutral font-bold text-xl">Bếp Cuốn Đà Nẵng</div>
                <div className="text-saffron-gold text-xs">MICHELIN Selected</div>
              </div>
            </div>
            <p className="text-light-neutral/80 mb-4 max-w-md">
              Experience authentic Vietnamese cuisine in the heart of Da Nang. Where tradition meets excellence.
            </p>
            <div className="flex gap-4">
              <a
                href="https://facebook.com/bepcuondanang"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-light-neutral/10 rounded-full flex items-center justify-center hover:bg-saffron-gold hover:text-charcoal-base transition-colors"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://instagram.com/bepcuondanang"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-light-neutral/10 rounded-full flex items-center justify-center hover:bg-saffron-gold hover:text-charcoal-base transition-colors"
                aria-label="Instagram"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>
              <a
                href="https://tripadvisor.com/bepcuondanang"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-light-neutral/10 rounded-full flex items-center justify-center hover:bg-saffron-gold hover:text-charcoal-base transition-colors"
                aria-label="TripAdvisor"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.006 4.295c-2.67 0-5.338.784-7.631 2.35H.145l1.99 2.478s-.42.424-.816.899C-.963 12.888-.751 17.126 2.226 19.766c2.977 2.64 7.636 2.373 10.388-.597.697-.753 1.245-1.604 1.628-2.507.384.903.932 1.754 1.629 2.507 2.752 2.97 7.411 3.237 10.387.597 2.978-2.64 3.189-6.878.906-9.744-.396-.475-.815-.899-.815-.899l1.99-2.478h-4.23c-2.294-1.566-4.962-2.35-7.632-2.35h-.471zm.116 1.25c2.075 0 4.047.507 5.816 1.37l-1.05 1.302c-1.302-.627-2.765-.973-4.297-.973-1.533 0-2.996.346-4.297.973l-1.05-1.302c1.769-.863 3.742-1.37 5.817-1.37h.061zm-6.509 3.103c2.977-2.64 7.636-2.373 10.388.597.697.752 1.245 1.603 1.628 2.506.384-.903.932-1.754 1.628-2.506 2.753-2.97 7.412-3.237 10.388-.597 2.978 2.64 3.19 6.878.907 9.744-2.283 2.866-6.837 3.386-10.16.76-3.324-2.625-3.819-7.41-1.102-10.683-.696-.752-1.605-1.267-2.617-1.493-1.012.226-1.921.741-2.617 1.493 2.717 3.273 2.222 8.058-1.102 10.683-3.323 2.626-7.877 2.106-10.16-.76-2.283-2.866-2.071-7.104.907-9.744zm5.878 2.58c-1.63 0-2.953 1.323-2.953 2.954 0 1.63 1.323 2.953 2.953 2.953 1.631 0 2.954-1.323 2.954-2.953 0-1.631-1.323-2.954-2.954-2.954zm6.509 0c-1.63 0-2.953 1.323-2.953 2.954 0 1.63 1.323 2.953 2.953 2.953 1.631 0 2.954-1.323 2.954-2.953 0-1.631-1.323-2.954-2.954-2.954zm-6.509 1.477c.815 0 1.476.662 1.476 1.477 0 .816-.661 1.476-1.476 1.476-.816 0-1.477-.66-1.477-1.476 0-.815.661-1.477 1.477-1.477zm6.509 0c.815 0 1.476.662 1.476 1.477 0 .816-.661 1.476-1.476 1.476-.816 0-1.477-.66-1.477-1.476 0-.815.661-1.477 1.477-1.477z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-saffron-gold font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-light-neutral/80 hover:text-saffron-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/menu" className="text-light-neutral/80 hover:text-saffron-gold transition-colors">
                  Menu
                </Link>
              </li>
              <li>
                <Link href="/reserve" className="text-light-neutral/80 hover:text-saffron-gold transition-colors">
                  Reservations
                </Link>
              </li>
              <li>
                <Link href="/order" className="text-light-neutral/80 hover:text-saffron-gold transition-colors">
                  Order Online
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-light-neutral/80 hover:text-saffron-gold transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-saffron-gold font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-light-neutral/80">
              <li className="flex items-start gap-2">
                <svg className="w-5 h-5 text-saffron-gold flex-shrink-0 mt-0.5" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path>
                  <path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path>
                </svg>
                <span className="text-sm">31-33 Trần Bạch Đằng<br/>Sơn Trà, Da Nang</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-saffron-gold flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path>
                </svg>
                <a href="tel:+84987654321" className="text-sm hover:text-saffron-gold transition-colors">
                  +84 987 654 321
                </a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-5 h-5 text-saffron-gold flex-shrink-0" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                </svg>
                <span className="text-sm">10:30 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-light-neutral/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-light-neutral/60 text-sm">
            © {currentYear} Bếp Cuốn Đà Nẵng. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-light-neutral/60 hover:text-saffron-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-light-neutral/60 hover:text-saffron-gold transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}