import TopHeader from "./components/TopHeader.tsx";
import Header from "./components/Header.tsx";
import Hero from "./components/Hero.tsx";
import TrackShipment from "./components/TrackShipment.tsx";
import Pinduoduo from "./components/Pinduoduo.tsx";
import Blog from "./components/Blog.tsx";
import HowToUse from "./components/HowToUse.tsx";
import SmartServices from "./components/SmartServices.tsx";
import Export from "./components/Export.tsx";
import VideoSection from "./components/VideoSection.tsx";
import BestShops from "./components/BestShops.tsx";
import Footer from "./components/Footer.tsx";

function App() {
    return (
        <div>
            <TopHeader/>
            <Header/>
            <Hero/>
            <TrackShipment/>
            <Pinduoduo/>
            <Blog/>
            <HowToUse/>
            <SmartServices/>
            <Export/>
            <VideoSection/>
            <BestShops/>
            <Footer/>
        </div>
    );
}

export default App;
