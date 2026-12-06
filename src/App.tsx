import { useState } from 'react';
import { CartProvider } from './context/CartContext';
import type { CartItem, MenuItem } from './types/kopiLoka';
import { Header } from './components/sections/Header';
import { HeroSection } from './components/sections/HeroSection';
import { MenuSection } from './components/sections/MenuSection';
import { SanctuarySection } from './components/sections/SanctuarySection';
import { ReservationSection } from './components/sections/ReservationSection';
import { Footer } from './components/sections/Footer';
import { CartBar } from './components/cart/CartBar';
import { CartDrawer } from './components/cart/CartDrawer';
import { ItemCustomizerSheet } from './components/cart/ItemCustomizerSheet';
import { ToastNotice } from './components/ui/ToastNotice';
import { SplashScreen } from './components/ui/SplashScreen';

export function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeItem, setActiveItem] = useState<MenuItem | null>(null);
  const [editingEntry, setEditingEntry] = useState<CartItem | null>(null);

  const handleOpenCustomize = (item: MenuItem) => {
    setEditingEntry(null);
    setActiveItem(item);
  };

  const handleEditCartItem = (entry: CartItem) => {
    setDrawerOpen(false);
    setEditingEntry(entry);
    setActiveItem(entry.item);
  };

  const handleCloseCustomize = () => {
    const wasEditing = Boolean(editingEntry);
    setActiveItem(null);
    setEditingEntry(null);
    if (wasEditing) {
      setDrawerOpen(true);
    }
  };

  return (
    <CartProvider>
      <SplashScreen />
      <div className="min-h-[100svh] bg-paper text-charcoal">
        <Header />

        <main>
          <HeroSection />
          <MenuSection onSelectItemForCustomize={handleOpenCustomize} />
          <SanctuarySection onSelectItemForCustomize={handleOpenCustomize} />
          <ReservationSection />
        </main>

        <Footer />

        <CartBar onOpenDrawer={() => setDrawerOpen(true)} />
        <ToastNotice />

        <ItemCustomizerSheet
          item={activeItem}
          editingEntry={editingEntry}
          onClose={handleCloseCustomize}
        />

        <CartDrawer
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          onEditCartItem={handleEditCartItem}
        />
      </div>
    </CartProvider>
  );
}

export default App;
