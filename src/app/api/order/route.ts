import { NextRequest, NextResponse } from 'next/server'

// TypeScript interfaces for type safety
interface OrderItem {
  id: string
  name: string
  quantity: number
  price: number
}

interface OrderRequest {
  items: OrderItem[]
  customerInfo: {
    name: string
    phone: string
    address: string
    email?: string
  }
  deliveryMethod: 'delivery' | 'pickup'
  paymentMethod: 'cash' | 'card' | 'momo' | 'zalopay'
  notes?: string
  totalAmount: number
}

interface SapoOrderPayload {
  order: {
    line_items: Array<{
      variant_id: string
      quantity: number
      price: number
    }>
    customer: {
      first_name: string
      phone: string
      email?: string
      default_address: {
        address1: string
      }
    }
    fulfillment_status: string
    financial_status: string
    note?: string
    tags: string
    total_price: number
  }
}

// Validate order data
function validateOrderRequest(data: unknown): data is OrderRequest {
  if (!data || typeof data !== 'object') return false
  
  const order = data as OrderRequest
  
  // Validate required fields
  if (!Array.isArray(order.items) || order.items.length === 0) return false
  if (!order.customerInfo?.name || !order.customerInfo?.phone) return false
  if (!order.deliveryMethod || !['delivery', 'pickup'].includes(order.deliveryMethod)) return false
  if (!order.paymentMethod || !['cash', 'card', 'momo', 'zalopay'].includes(order.paymentMethod)) return false
  if (typeof order.totalAmount !== 'number' || order.totalAmount <= 0) return false
  
  // Validate items
  for (const item of order.items) {
    if (!item.id || !item.name || typeof item.quantity !== 'number' || typeof item.price !== 'number') {
      return false
    }
    if (item.quantity <= 0 || item.price < 0) return false
  }
  
  return true
}

// Sanitize and transform data for Sapo API
function transformToSapoPayload(order: OrderRequest): SapoOrderPayload {
  return {
    order: {
      line_items: order.items.map(item => ({
        variant_id: item.id,
        quantity: item.quantity,
        price: item.price
      })),
      customer: {
        first_name: order.customerInfo.name,
        phone: order.customerInfo.phone,
        email: order.customerInfo.email,
        default_address: {
          address1: order.customerInfo.address
        }
      },
      fulfillment_status: order.deliveryMethod === 'pickup' ? 'pending' : 'unfulfilled',
      financial_status: order.paymentMethod === 'cash' ? 'pending' : 'paid',
      note: order.notes,
      tags: `${order.deliveryMethod},${order.paymentMethod}`,
      total_price: order.totalAmount
    }
  }
}

// POST handler - Secure API proxy middleware
export async function POST(request: NextRequest) {
  try {
    // Rate limiting check (in production, use a proper rate limiter like Upstash)
    // const ip = request.ip || request.headers.get('x-forwarded-for') || 'unknown'
    
    // Parse request body
    const body = await request.json()
    
    // Validate order data
    if (!validateOrderRequest(body)) {
      return NextResponse.json(
        { 
          success: false, 
          error: 'Invalid order data. Please check all required fields.' 
        },
        { status: 400 }
      )
    }
    
    // Get API secret from environment variable - NEVER expose to client
    const sapoApiToken = process.env.SAPO_API_SECRET_TOKEN
    
    if (!sapoApiToken) {
      console.error('SAPO_API_SECRET_TOKEN is not configured')
      return NextResponse.json(
        { 
          success: false, 
          error: 'Service configuration error. Please contact support.' 
        },
        { status: 500 }
      )
    }
    
    // Transform order data to Sapo format
    const sapoPayload = transformToSapoPayload(body)
    
    // Send order to Sapo POS system
    // In production, this would be the actual Sapo API endpoint
    const sapoResponse = await fetch('https://api.mysapo.vn/admin/orders.json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${sapoApiToken}`,
        'X-Sapo-Access-Token': sapoApiToken
      },
      body: JSON.stringify(sapoPayload)
    })
    
    if (!sapoResponse.ok) {
      const errorData = await sapoResponse.json().catch(() => ({}))
      console.error('Sapo API error:', errorData)
      
      return NextResponse.json(
        { 
          success: false, 
          error: 'Failed to process order. Please try again or contact us directly.' 
        },
        { status: 502 }
      )
    }
    
    const sapoData = await sapoResponse.json()
    
    // Log successful order (in production, log to monitoring service)
    console.log('Order processed successfully:', {
      orderId: sapoData.order?.id,
      customer: body.customerInfo.name,
      amount: body.totalAmount,
      timestamp: new Date().toISOString()
    })
    
    // Return success response to client
    return NextResponse.json({
      success: true,
      orderId: sapoData.order?.id || `ORD-${Date.now()}`,
      message: 'Order placed successfully! We will contact you shortly.',
      estimatedDelivery: body.deliveryMethod === 'delivery' ? '30-45 minutes' : '15-20 minutes'
    }, { status: 201 })
    
  } catch (error) {
    // Log error securely (never expose internal details to client)
    console.error('Order processing error:', error)
    
    return NextResponse.json(
      { 
        success: false, 
        error: 'An unexpected error occurred. Please try again later or contact us at +84 702 689 989.' 
      },
      { status: 500 }
    )
  }
}

// Prevent other HTTP methods
export async function GET() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function PUT() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}

export async function DELETE() {
  return NextResponse.json(
    { error: 'Method not allowed' },
    { status: 405 }
  )
}