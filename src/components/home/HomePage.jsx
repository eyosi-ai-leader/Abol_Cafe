import Navbar from "@/components/layout/Navbar";
import { MenuProvider } from "@/components/menu/MenuContext";
import Menu from "@/components/menu/Menu";
import Hero from "./Hero";
import DayNight from "./DayNight";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MenuProvider>
          <DayNight />
          <Menu />
        </MenuProvider>
      </main>
    </>
  );
}