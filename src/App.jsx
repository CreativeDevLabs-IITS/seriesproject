import { useRef, useState } from "react";
import CustomCursor from "./components/CustomCursor";
import Envelope from "./components/Envelope";
import Navigation from "./components/Navigation";
import Footer from "./components/Footer";
import BackgroundMusic from "./components/BackgroundMusic";
import Hero from "./components/sections/Hero";
import Invitation from "./components/sections/Invitation";
import OurStory from "./components/sections/OurStory";
import WeddingDetails from "./components/sections/WeddingDetails";
import Entourage from "./components/sections/Entourage";
import WeddingSymbols from "./components/sections/WeddingSymbols";
import Countdown from "./components/sections/Countdown";
import DressCode from "./components/sections/DressCode";
import GiftInfo from "./components/sections/GiftInfo";
import Closing from "./components/sections/Closing";

export default function App() {
  const [opened, setOpened] = useState(false);
  const musicRef = useRef(null);

  return (
    <>
      <CustomCursor />
      <BackgroundMusic ref={musicRef} visible={opened} />

      {!opened && (
        <Envelope onOpen={() => setOpened(true)} onRequestPlay={() => musicRef.current?.play()} />
      )}

      {opened && (
        <div className="min-h-screen bg-ivory">
          <Navigation />
          <main>
            <Hero />
            <Invitation />
            <OurStory />
            <WeddingDetails />
            <Entourage />
            <WeddingSymbols />
            <Countdown />
            <DressCode />
            <GiftInfo />
            <Closing />
          </main>
          <Footer />
        </div>
      )}
    </>
  );
}
