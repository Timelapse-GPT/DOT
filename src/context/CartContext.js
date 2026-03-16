import React, { createContext, useContext, useReducer } from 'react';

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existing = state.items.find(i => i.productId === action.product.id);
      if (existing) {
        return {
          ...state,
          items: state.items.map(i =>
            i.productId === action.product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          ),
        };
      }
      return {
        ...state,
        storeId: state.storeId || action.product.storeId,
        storeName: state.storeName || action.storeName,
        items: [
          ...state.items,
          {
            productId: action.product.id,
            name: action.product.name,
            price: action.product.price,
            image: action.product.image,
            unit: action.product.unit,
            quantity: 1,
          },
        ],
      };
    }
    case 'REMOVE_ITEM': {
      const existing = state.items.find(i => i.productId === action.productId);
      if (!existing) return state;
      if (existing.quantity === 1) {
        const newItems = state.items.filter(i => i.productId !== action.productId);
        return {
          ...state,
          storeId: newItems.length === 0 ? null : state.storeId,
          storeName: newItems.length === 0 ? null : state.storeName,
          items: newItems,
        };
      }
      return {
        ...state,
        items: state.items.map(i =>
          i.productId === action.productId
            ? { ...i, quantity: i.quantity - 1 }
            : i
        ),
      };
    }
    case 'CLEAR_CART':
      return { storeId: null, storeName: null, items: [] };
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, {
    storeId: null,
    storeName: null,
    items: [],
  });

  const totalItems = cart.items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  const addItem = (product, storeName) => {
    if (cart.storeId && cart.storeId !== product.storeId) {
      return { conflict: true, message: 'سلتك تحتوي على منتجات من بقالة أخرى. هل تريد إفراغ السلة والبدء من هنا؟' };
    }
    dispatch({ type: 'ADD_ITEM', product, storeName });
    return { conflict: false };
  };

  const removeItem = (productId) => {
    dispatch({ type: 'REMOVE_ITEM', productId });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const getQuantity = (productId) => {
    const item = cart.items.find(i => i.productId === productId);
    return item ? item.quantity : 0;
  };

  return (
    <CartContext.Provider value={{ cart, totalItems, subtotal, addItem, removeItem, clearCart, getQuantity }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
