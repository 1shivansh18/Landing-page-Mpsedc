import Header from "./component/layout/Header";
import HeroSection from "./component/home/HeroSection";
import NotificationBar from "./component/home/NotificationBar";
import AboutSection from "./component/home/AboutSection";
import OurProjects from "./component/home/OurProjects";
import WhatsNew from "./component/home/WhatsNew";
import GovernmentLinks from "./component/home/GovernmentLinks";
import Footer from "./component/layout/Footer";
import EnquireNow from "./component/common/EnquireNow";


function App() {
  return (
    <>
      <Header/>
      <main>
        <HeroSection/>
        <NotificationBar/>
        <AboutSection/>
        <OurProjects/>
        <WhatsNew/>
        <GovernmentLinks/>
      </main>
      <EnquireNow/>
      <Footer/>
    </>
  );
}

export default App;