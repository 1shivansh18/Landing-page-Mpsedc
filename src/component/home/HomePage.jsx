import AboutSection from "./AboutSection";
import GovernmentLinks from "./GovernmentLinks";
import HeroSection from "./HeroSection";
import NotificationBar from "./NotificationBar";
import OurProjects from "./OurProjects";
import WhatsNew from "./WhatsNew";
import EnquireNow from "../common/EnquireNow";

export default function HomePage() {
  return (
    <>
      <main>
        <HeroSection />
        <NotificationBar />
        <AboutSection />
        <OurProjects />
        <WhatsNew />
        <GovernmentLinks />
      </main>
      <EnquireNow />
    </>
  );
}
