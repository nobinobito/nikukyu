import {DesktopFamilyGallery} from "@/components/layout/DesktopFamilyGallery/DesktopFamilyGallery";
import {DesktopMenu} from "@/components/layout/DesktopMenu/DesktopMenu";
import {FixedReservationBar} from "@/components/layout/FixedReservationBar/FixedReservationBar";
import {IntroMessageOverlay} from "@/components/layout/IntroMessageOverlay/IntroMessageOverlay";
import styles from "./EyelashPage.module.css";
import {MobileMenu} from "@/components/layout/MobileMenu/MobileMenu";
import {HeroSection} from "@/features/eyelash/sections/HeroSection/HeroSection";
import {AboutSection} from "@/features/eyelash/sections/AboutSection/AboutSection";
import {ExperienceSection} from "@/features/eyelash/sections/ExperienceSection/ExperienceSection";
import {SalonGallerySection} from "@/components/common/SalonGallerySection/SalonGallerySection";
import {FeaturesSection} from "@/features/eyelash/sections/FeaturesSection/FeaturesSection";
import {MobileGallerySection} from "@/features/eyelash/sections/MobileGallerySection/MobileGallerySection";
import {Footer} from "@/components/layout/Footer/Footer";
import {OnlineStoreSection} from "@/features/eyelash/sections/OnlineStoreSection/OnlineStoreSection";
import {HairSalonSection} from "@/features/eyelash/sections/HairSalonSection/HairSalonSection";
import {PaymentsSection} from "@/features/eyelash/sections/PaymentsSection/PaymentsSection";
import {ReservationGuideSection} from "@/features/eyelash/sections/ReservationGuideSection/ReservationGuideSection";
import {SalonInformationSection} from "@/features/eyelash/sections/SalonInformationSection/SalonInformationSection";
import {SalonProductsSection} from "@/features/eyelash/sections/SalonProductsSection/SalonProductsSection";
import {HomePageProvider} from "@/features/home/HomePageProvider";
import {MenuSection} from "@/features/eyelash/sections/MenuSection/MenuSection";
import {StaffSection} from "@/features/eyelash/sections/StaffSection/StaffSection";

export function EyelashPage() {
  return (
    <div className={styles.siteShell}>
      <HomePageProvider>
        <IntroMessageOverlay lines={[
          "1席だけの",
          "貸し切りアイラッシュサロン",
          "にんげんのまつげやさんです",
        ]}/>
        <MobileMenu/>
        <DesktopFamilyGallery/>
        <DesktopMenu/>
        <FixedReservationBar/>
        <main className={styles.main}>
          <HeroSection/>
          <AboutSection/>
          <MobileGallerySection/>
          <FeaturesSection/>
          <ExperienceSection/>
          <SalonGallerySection/>
          <MenuSection/>
          <StaffSection/>
          <SalonProductsSection/>
          <OnlineStoreSection/>
          <HairSalonSection/>
          <PaymentsSection/>
          <SalonInformationSection/>
          <ReservationGuideSection/>
          <Footer/>
        </main>
      </HomePageProvider>
    </div>
  );
}
