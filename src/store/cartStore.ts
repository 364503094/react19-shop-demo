// src/store/cartStore.ts
// 零依赖购物车 store：基于 useSyncExternalStore 的轻量外部状态管理。
// 学习项目无需安装 zustand；后续若想用 zustand，可保持 add/remove/setQty 同名 API 平滑替换。
import { useSyncExternalStore } from 'react'
import type { Product } from '../data/mock'

export interface CartItem {
  productId: string
  title: string
  price: number
  emoji: string
  qty: number
}

let items: CartItem[] = []
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

function subscribe(callback: () => void) {
  listeners.add(callback)
  return () => {
    listeners.delete(callback)
  }
}

function getSnapshot() {
  return items
}

export const cartStore = {
  add(product: Product, qty = 1) {
    const existing = items.find((i) => i.productId === product.id)
    if (existing) {
      items = items.map((i) =>
        i.productId === product.id ? { ...i, qty: i.qty + qty } : i,
      )
    } else {
      items = [
        ...items,
        {
          productId: product.id,
          title: product.title,
          price: product.price,
          emoji: product.emoji,
          qty,
        },
      ]
    }
    emit()
  },

  remove(productId: string) {
    items = items.filter((i) => i.productId !== productId)
    emit()
  },

  setQty(productId: string, qty: number) {
    if (qty <= 0) {
      cartStore.remove(productId)
      return
    }
    items = items.map((i) => (i.productId === productId ? { ...i, qty } : i))
    emit()
  },

  clear() {
    items = []
    emit()
  },

  count() {
    return items.reduce((sum, i) => sum + i.qty, 0)
  },

  total() {
    return items.reduce((sum, i) => sum + i.price * i.qty, 0)
  },
}

/** 在组件中订阅购物车列表，组件会在 items 变化时重渲染 */
export function useCart(): CartItem[] {
  return useSyncExternalStore(subscribe, getSnapshot)
}
