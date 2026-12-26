import { useState } from "react";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Benefits from "./sections/Benefits";
import Collection from "./sections/Collection";
import Reviews from "./sections/Reviews";
import Faq from "./sections/Faq";
import OrderForm from "./sections/OrderForm";

import Footer from "./sections/Footer";

export default function App() {
  const [selectedSetId, setSelectedSetId] = useState("");

  return (
    <>
      <Header />
      <main className="flex flex-col gap-16 pt-6 lg:gap-24">
        <Hero />
        <About />
        <Benefits />
        <Collection onChoose={setSelectedSetId} />
        <Reviews />
        <Faq />
        <OrderForm selectedSetId={selectedSetId} onSetChange={setSelectedSetId} />
      </main>
      <Footer />
    </>
  );
}
