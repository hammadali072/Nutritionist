import BlogSection from "../components/blogSec/blogSec";
import FeatureSection from "../components/featureSec/featureSec";
import HeroSection from "../components/heroSec/heroSec";
import PricingSection from "../components/pricingSec/pricingSec";
import TestimonialSection from "../components/testimonialSec/testimonialSec";

const Homepage = () => {
    return (
        <>
            <HeroSection />
            <FeatureSection />
            <BlogSection />
            <TestimonialSection />
            <PricingSection />
        </>
    )
}

export default Homepage;