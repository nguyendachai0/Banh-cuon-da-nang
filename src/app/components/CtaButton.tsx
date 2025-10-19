import Link from 'next/link'
import { ReactNode } from 'react'

interface CtaButtonProps {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  className?: string
  external?: boolean
}

export default function CtaButton({ 
  href, 
  children, 
  variant = 'primary',
  className = '',
  external = false
}: CtaButtonProps) {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 font-semibold text-lg rounded-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
  
  const variantStyles = {
    primary: "bg-accent-red text-white hover:bg-accent-red/90",
    secondary: "bg-saffron-gold text-charcoal-base hover:bg-saffron-gold/90"
  }
  
  const combinedStyles = `${baseStyles} ${variantStyles[variant]} ${className}`
  
  if (external) {
    return (
      <a
        href={href}
        className={combinedStyles}
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    )
  }
  
  return (
    <Link href={href} className={combinedStyles}>
      {children}
    </Link>
  )
}