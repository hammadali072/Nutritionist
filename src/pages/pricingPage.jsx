import { useState } from "react";
import { PricingPageData } from "../Data";

import HeaderInner from "../components/headerInner/headerInner";
import TitleComponent from "../components/titleComponent/titleComponent";
import PricingComparisonTableSection from "../components/pricingComparisonTableSec/pricingComparisonTableSec";
import PricingCard2 from "../components/pricingSec/PricingCard2";
import FaqSec from "../components/faqSec/faqSec";

const PricingPage = () => {
    const [activeTab, setActiveTab] = useState("monthly");

    return (
        <>
            <HeaderInner
                heading="Our Pricing"
                description="At Nutritionist, we offer flexible pricing options to accommodate your unique requirements and budget. Our goal is to provide you with exceptional personalized nutrition coaching that is accessible and tailored to your needs. Choose from our three plans below and take the first step towards a healthier lifestyle"
            />
            <div className="flex flex-col items-center 2xl:gap-3 gap-2.5 2xl:my-12 my-10">
                <div className="inline-flex p-2.5 rounded-8 border border-green80">
                    <div
                        onClick={() => setActiveTab("monthly")}
                        className={`py-2.5 px-6 rounded-6 cursor-pointer ${activeTab === "monthly" ? "bg-darkgreen20 text-white" : "bg-transparent text-grey30"}`}
                    >
                        <TitleComponent size="base-medium">Monthly</TitleComponent>
                    </div>
                    <div
                        onClick={() => setActiveTab("yearly")}
                        className={`py-2.5 px-6 rounded-6 cursor-pointer ${activeTab === "yearly" ? "bg-darkgreen20 text-white" : "bg-transparent text-grey30"}`}
                    >
                        <TitleComponent size="base-medium">Yearly</TitleComponent>
                    </div>
                </div>
                <TitleComponent size="base-medium" className="text-grey30">Save 50% on Yearly</TitleComponent>
            </div>
            <section>
                <div className="container">
                    <div className="grid lg:grid-cols-3 2xl:gap-8 gap-6">
                        {PricingPageData[activeTab].map((data, index) => (
                            <PricingCard2 data={data} key={index} />
                        ))}
                    </div>
                </div>
            </section>
            <PricingComparisonTableSection />
            <FaqSec />
        </>
    )
}

export default PricingPage;