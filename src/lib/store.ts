'use client';

import { create } from 'zustand';
import { CartItem, Product, Workshop } from '@/types';

interface StoreState {
  // Cart
  cart: CartItem[];
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (item: Omit<CartItem, 'id'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getCartSubtotal: () => number;
  getCartCount: () => number;

  // Wishlist
  wishlist: string[]; // product IDs
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;

  // Pincode & Shipping
  pincode: string;
  pincodeCity: string;
  isPincodeValid: boolean | null;
  setPincode: (pincode: string, city?: string, valid?: boolean) => void;

  // Quick View & Modals
  quickViewProduct: Product | null;
  setQuickViewProduct: (product: Product | null) => void;

  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;

  // Workshop Booking Modal
  bookingWorkshop: Workshop | null;
  setBookingWorkshop: (workshop: Workshop | null) => void;
}

const FREE_SHIPPING_THRESHOLD = 999;

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  isCartOpen: false,

  openCart: () => set({ isCartOpen: true }),
  closeCart: () => set({ isCartOpen: false }),

  addToCart: (item) => {
    const { cart } = get();
    // Unique ID based on productId + variantId + custom text + workshop kit flag
    const customKey = item.customization ? JSON.stringify(item.customization) : '';
    const variantKey = item.variantId || '';
    const workshopKey = item.workshopDetails ? `${item.workshopDetails.workshopId}-${item.workshopDetails.includesKit}` : '';
    const uniqueId = `${item.productId}-${variantKey}-${customKey}-${workshopKey}`;

    const existingIndex = cart.findIndex((i) => i.id === uniqueId);

    if (existingIndex > -1) {
      const updatedCart = [...cart];
      updatedCart[existingIndex].quantity += item.quantity;
      set({ cart: updatedCart, isCartOpen: true });
    } else {
      set({ cart: [...cart, { ...item, id: uniqueId }], isCartOpen: true });
    }
  },

  removeFromCart: (id) => {
    set({ cart: get().cart.filter((item) => item.id !== id) });
  },

  updateQuantity: (id, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(id);
      return;
    }
    set({
      cart: get().cart.map((item) => (item.id === id ? { ...item, quantity } : item)),
    });
  },

  clearCart: () => set({ cart: [] }),

  getCartSubtotal: () => {
    return get().cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  },

  getCartCount: () => {
    return get().cart.reduce((sum, item) => sum + item.quantity, 0);
  },

  // Wishlist
  wishlist: [],
  toggleWishlist: (productId) => {
    const { wishlist } = get();
    if (wishlist.includes(productId)) {
      set({ wishlist: wishlist.filter((id) => id !== productId) });
    } else {
      set({ wishlist: [...wishlist, productId] });
    }
  },
  isInWishlist: (productId) => get().wishlist.includes(productId),

  // Pincode
  pincode: '',
  pincodeCity: '',
  isPincodeValid: null,
  setPincode: (pincode, city = '', valid = true) => {
    set({ pincode, pincodeCity: city, isPincodeValid: valid });
  },

  // Modals
  quickViewProduct: null,
  setQuickViewProduct: (product) => set({ quickViewProduct: product }),

  isCheckoutOpen: false,
  openCheckout: () => set({ isCheckoutOpen: true, isCartOpen: false }),
  closeCheckout: () => set({ isCheckoutOpen: false }),

  bookingWorkshop: null,
  setBookingWorkshop: (workshop) => set({ bookingWorkshop: workshop }),
}));

export { FREE_SHIPPING_THRESHOLD };
