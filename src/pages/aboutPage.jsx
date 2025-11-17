import TitleComponent from '../components/titleComponent/titleComponent';
import OurStorySec from '../components/ourStorySec/ourStorySec';
import AchievementSection from '../components/achievmentSec/achievmentSec';
import PreFooterBanner from '../components/preFooterBanner/preFooterBanner';

import aboutImage from '../assets/about-page-img.webp';

const AboutPage = () => {
    return (
        <>
            <div className="2xl:py-24 md:py-20 py-8">
                <div className="container">
                    <img src={aboutImage} alt="About Image" />
                </div>
            </div>
            <section>
                <div className="container">
                    <div className='flex flex-col 2xl:gap-12 md:gap-10 gap-5 2xl:p-24 md:p-20 py-8 px-5 bg-green95 border border-green85 rounded-12 text-center '>
                        <TitleComponent type='h2' className='text-grey15'>Welcome to Nutritionist</TitleComponent>
                        <TitleComponent size='base-medium' className='text-grey20'>
                            Your trusted source for personalized nutrition coaching. Our mission is to help you achieve your weight loss and health goals through tailored nutrition plans and expert guidance. We understand that every individual is unique, and that's why we believe in providing personalized solutions that fit your lifestyle and preferences. With our team of qualified nutritionists and dietitians, we are dedicated to empowering you with the knowledge and tools you need to make lasting changes. Whether you want to shed those extra pounds, improve your overall well-being, or develop a healthier relationship with food, we are here to support you every step of the way. At Nutritionist, we believe that healthy eating should be enjoyable and sustainable. We emphasize the importance of balanced nutrition, focusing on whole foods and mindful eating practices. Our approach is rooted in scientific research and evidence-based strategies, ensuring that you receive the most up-to-date and accurate information. Join our community of individuals committed to transforming their lives through nutrition. Take control of your health, boost your energy levels, and discover the joy of nourishing your body with wholesome foods. We are here to guide you towards a healthier, happier you.
                        </TitleComponent>
                    </div>
                </div>
            </section>
            <OurStorySec />
            <AchievementSection />
            <PreFooterBanner
                heading="We Are Proud of Our Achievements"
                description="But our ultimate satisfaction comes from seeing our clients achieve their goals and live healthier, happier lives. Join Nutritionist today and embark on your own transformative journey towards optimal health and well-being."
                buttonText="Book a Demo"
            />
        </>
    )
}

export default AboutPage;