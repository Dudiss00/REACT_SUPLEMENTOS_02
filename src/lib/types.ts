// src/lib/types.ts
interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  featured?: boolean
}

export type { Product }
