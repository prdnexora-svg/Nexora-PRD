import HeroSection from '../components/HeroSection';
import DiscoveryHub from '../components/DiscoveryHub';
import PopularCategories from '../components/PopularCategories';
import TopRatedBusinesses from '../components/TopRatedBusinesses';
import RecommendedForYou from '../components/RecommendedForYou';
import SponsoredBrands from '../components/SponsoredBrands';
import SponsoredVideoAds from '../components/SponsoredVideoAds';
import OffersAndDiscounts from '../components/OffersAndDiscounts';
import NearbyShops from '../components/NearbyShops';
import PriceComparison from '../components/PriceComparison';
import TrustIndex from '../components/TrustIndex';
import TrendingThisWeek from '../components/TrendingThisWeek';
import BeautyClub from '../components/BeautyClub';
import CustomerBenefits from '../components/CustomerBenefits';
import PartnerPortalsCTA from '../components/PartnerPortalsCTA';
import AppDownload from '../components/AppDownload';
import ReviewsTestimonials from '../components/ReviewsTestimonials';
import FinalCTA from '../components/FinalCTA';

export default function Home() {
  return (
    <div className="bg-[#F8FAFC]">
      <HeroSection />
      <DiscoveryHub />
      <PopularCategories />
      <TopRatedBusinesses />
      <RecommendedForYou />
      <SponsoredBrands />
      <SponsoredVideoAds />
      <OffersAndDiscounts />
      <NearbyShops />
      <PriceComparison />
      <TrustIndex />
      <TrendingThisWeek />
      <BeautyClub />
      <CustomerBenefits />
      <PartnerPortalsCTA />
      <AppDownload />
      <ReviewsTestimonials />
      <FinalCTA />
    </div>
  );
}
