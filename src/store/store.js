import create from 'zustand';

// Products Store
export const useProductStore = create((set) => ({
  products: [
    { id: 1, name: 'Laptop', price: 999, image: 'https://via.placeholder.com/300?text=Laptop', category: 'electronics' },
    { id: 2, name: 'Smartphone', price: 599, image: 'https://via.placeholder.com/300?text=Smartphone', category: 'electronics' },
    { id: 3, name: 'Headphones', price: 149, image: 'https://via.placeholder.com/300?text=Headphones', category: 'electronics' },
    { id: 4, name: 'Tablet', price: 399, image: 'https://via.placeholder.com/300?text=Tablet', category: 'electronics' },
    { id: 5, name: 'Watch', price: 199, image: 'https://via.placeholder.com/300?text=Watch', category: 'accessories' },
    { id: 6, name: 'Camera', price: 799, image: 'https://via.placeholder.com/300?text=Camera', category: 'electronics' },
  ],
  filteredProducts: [],
  filterByCategory: (category) => set((state) => ({
    filteredProducts: category === 'all' ? state.products : state.products.filter(p => p.category === category)
  })),
  getProducts: () => create.getState().products,
}));

// Cart Store
export const useCartStore = create((set, get) => ({
  cart: JSON.parse(localStorage.getItem('cart')) || [],
  
  addToCart: (product) => set((state) => {
    const existingItem = state.cart.find(item => item.id === product.id);
    let updatedCart;
    
    if (existingItem) {
      updatedCart = state.cart.map(item =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
    } else {
      updatedCart = [...state.cart, { ...product, quantity: 1 }];
    }
    
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    return { cart: updatedCart };
  }),
  
  removeFromCart: (productId) => set((state) => {
    const updatedCart = state.cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    return { cart: updatedCart };
  }),
  
  updateQuantity: (productId, quantity) => set((state) => {
    const updatedCart = state.cart.map(item =>
      item.id === productId ? { ...item, quantity } : item
    ).filter(item => item.quantity > 0);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
    return { cart: updatedCart };
  }),
  
  clearCart: () => set(() => {
    localStorage.removeItem('cart');
    return { cart: [] };
  }),
  
  getTotalPrice: () => {
    return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  }
}));

// User Store
export const useUserStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('user')) || null,
  isAuthenticated: !!JSON.parse(localStorage.getItem('user')),
  
  login: (email, password) => set(() => {
    const user = { email, name: email.split('@')[0] };
    localStorage.setItem('user', JSON.stringify(user));
    return { user, isAuthenticated: true };
  }),
  
  logout: () => set(() => {
    localStorage.removeItem('user');
    return { user: null, isAuthenticated: false };
  }),
  
  getUser: () => get().user
}));
