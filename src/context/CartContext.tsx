import React, { createContext, useContext, useEffect, useState } from 'react';
import type { DietaryType } from '../data/menuData';

export interface CartProductInput {
  id: string;
  name: string;
  category: string;
  categoryName: string;
  type: DietaryType;
  price: number;
  halfPrice?: number | null;
  image: string;
  description: string;
  pieces?: string;
  variants?: string[];
  hasVariants?: boolean;
  variantType?: string;
}

export interface CartItem extends CartProductInput {
  cartItemId: string;
  quantity: number;
  selectedVariant: string | null;
  selectedPortion: 'Full' | 'Half';
  unitPrice: number;
}

interface CartContextValue {
  cartItems: CartItem[];
  totalItemsCount: number;
  subtotal: number;
  isCartOpen: boolean;
  setIsCartOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: React.Dispatch<React.SetStateAction<boolean>>;
  activeProductModal: CartProductInput | null;
  setActiveProductModal: React.Dispatch<React.SetStateAction<CartProductInput | null>>;
  toastMessage: string | null;
  addToCart: (
    item: CartProductInput,
    quantity?: number,
    selectedVariant?: string | null,
    selectedPortion?: 'Full' | 'Half'
  ) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const CART_STORAGE_KEY = 'bawaal_food_cart_v1';

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeProductModal, setActiveProductModal] = useState<CartProductInput | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const removeFromCart = (cartItemId: string) => {
    setCartItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const addToCart = (
    item: CartProductInput,
    quantity = 1,
    selectedVariant: string | null = null,
    selectedPortion: 'Full' | 'Half' = 'Full'
  ) => {
    const unitPrice =
      selectedPortion === 'Half' && item.halfPrice ? item.halfPrice : item.price;
    const cartItemId = `${item.id}-${selectedVariant || 'default'}-${selectedPortion}`;

    setCartItems((prev) => {
      const idx = prev.findIndex((existing) => existing.cartItemId === cartItemId);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = {
          ...updated[idx],
          quantity: updated[idx].quantity + quantity,
        };
        return updated;
      }
      return [
        ...prev,
        {
          ...item,
          cartItemId,
          quantity,
          selectedVariant,
          selectedPortion,
          unitPrice,
        },
      ];
    });

    showToast(`Added ${quantity}× ${item.name} to your bag`);
  };

  const updateQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.cartItemId === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const totalItemsCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        totalItemsCount,
        subtotal,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        activeProductModal,
        setActiveProductModal,
        toastMessage,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return ctx;
}
