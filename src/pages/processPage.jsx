import { ProcessPageData } from "../Data";

import HeaderInner from "../components/headerInner/headerInner";
import PreFooterBanner from "../components/preFooterBanner/preFooterBanner";
import ProcessCard from "../components/processCard/processCard";
import SectionTitle from "../components/sectionTItle/sectionTItle";

const ProcessPage = () => {
    return (
        <>
            <HeaderInner
                heading="Your Journey to Health and Wellness"
                description="At Nutritionist, we believe in providing a personalized and comprehensive approach to help you achieve your health and wellness goals. Our 'How it Works' process is designed to guide you through each step of your journey, ensuring that you receive the support, knowledge, and tools you need to succeed. Here's a detailed breakdown of our process:"
            />
            <section className="2xl:pt-32 lg:pt-24 pt-12">
                <div className="container">
                    <SectionTitle
                        heading="How It Works"
                        description="We provide a step-by-step guide on how to get started on your journey towards better health and nutrition. We are here to simplify the process and make it easy for you to navigate our platform and access the resources you need to achieve your goals. Here's how it works"
                    />
                    <div className="grid lg:grid-cols-2 2xl:gap-y-28 md:gap-y-20 gap-y-16 2xl:gap-x-12 lg:gap-x-10 gap-x-6 pt-6">
                        {ProcessPageData.map((data, index) => (
                            <ProcessCard data={data} key={index} index={index} />
                        ))}
                    </div>
                </div>
            </section>
            <PreFooterBanner
                heading="Are you ready to embark on a transformative journey towards better health and wellness?"
                description="Join us at Nutritionist and let us guide you on the path to a healthier and happier you."
                buttonText="Join Us Now"
            />
        </>
    )
}

export default ProcessPage;