import { useState } from "react";
import { PricingData } from "../../Data";

import SectionTitle from "../sectionTItle/sectionTItle";
import TitleComponent from "../titleComponent/titleComponent";
import PricingCard from "./pricingCard";

const PricingSection = () => {
    const [activeTab, setActiveTab] = useState("monthly");

    return (
        <section className="2xl:py-32 lg:py-24 py-12">
            <div className="container">
                <SectionTitle
                    heading="Our Pricing"
                    description="We outline our flexible and affordable options to support you on your journey to optimal health and nutrition. We believe that everyone deserves access to personalized nutrition guidance and resources"
                />

                <div className="flex flex-col items-center 2xl:gap-3 gap-2.5 2xl:mb-12 mb-10">
                    <div className="inline-flex p-2.5 rounded-8 border border-green80">
                        <div
                            onClick={() => setActiveTab("monthly")}
                            className={`py-2.5 px-6 rounded-6 cursor-pointer ${activeTab === "monthly" ? "bg-darkgreen20 text-white" : "bg-transparent text-grey30"
                                }`}
                        >
                            <TitleComponent size="base-medium">Monthly</TitleComponent>
                        </div>
                        <div
                            onClick={() => setActiveTab("yearly")}
                            className={`py-2.5 px-6 rounded-6 cursor-pointer ${activeTab === "yearly" ? "bg-darkgreen20 text-white" : "bg-transparent text-grey30"
                                }`}
                        >
                            <TitleComponent size="base-medium">Yearly</TitleComponent>
                        </div>
                    </div>
                    <TitleComponent size="base-medium" className="text-grey30">
                        Save 50% on Yearly
                    </TitleComponent>
                </div>
                <div className="grid lg:grid-cols-3 md:grid-cols-2 2xl:gap-8 gap-5">
                    {PricingData[activeTab].map((data, index) => (
                        <PricingCard key={index} data={data} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PricingSection;
