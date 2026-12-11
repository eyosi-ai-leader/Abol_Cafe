import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import MobileBar from "@/components/layout/MobileBar";
import { CartProvider } from "@/components/cart/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";
import { MenuProvider } from "@/components/menu/MenuContext";
import Menu from "@/components/menu/Menu";
import Hero from "./Hero";
import DayNight from "./DayNight";
import Offers from "./Offers";
import Story from "./Story";
import Gallery from "./Gallery";
import Reviews from "./Reviews";
import Events from "./Events";
import Faq from "./Faq";
import Reserve from "./Reserve";

export default function HomePage() {
  return (
    <CartProvider>
      <Navbar />
      <main>
        <Hero />
        <MenuProvider>
          <DayNight />
          <Menu />
        </MenuProvider>
        <Offers />
        <Story />
        <Gallery />
        <Reviews />
        <Events />
        <Faq />
        <Reserve />
      </main>
      <Footer />
      <MobileBar />
      <CartDrawer />
    </CartProvider>
  );
}