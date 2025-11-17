import { useState } from "react";
import { TeamData } from "../Data";

import HeaderInner from "../components/headerInner/headerInner";
import PreFooterBanner from "../components/preFooterBanner/preFooterBanner";
import TeamCard from "../components/teamCard/teamCard";
import TitleComponent from "../components/titleComponent/titleComponent";

const TeamPage = () => {
    const [activeTab, setActiveTab] = useState("managementTeam");

    const tabs = [
        { key: "managementTeam", label: "Management Team" },
        { key: "nutritionistsDietitians", label: "Nutritionists & Dietitians" },
        { key: "customerSupport", label: "Customer Support" },
        { key: "marketingCommunications", label: "Marketing & Communications" },
        { key: "technologyDevelopment", label: "Technology & Development" },
    ];

    return (
        <>
            <HeaderInner
                heading="Meet Our Team of Experts"
                description="Our team at Nutritionist is composed of highly skilled professionals who are passionate about helping you achieve your health and wellness goals. With a diverse range of expertise in nutrition, coaching, and support, our team is dedicated to providing you with the guidance and personalized care you need. Get to know the experts behind our success and discover how they can make a positive impact on your journey to better health."
            />
            <section>
                <div className="container">
                    <div className='w-full p-8 bg-darkgreen20 rounded-b-10 mb-12 overflow-x-auto'>
                        <div className="flex xl:gap-4">
                            {tabs.map(({ key, label }) => (
                                <button
                                    key={key}
                                    onClick={() => setActiveTab(key)}
                                    className={`flex-shrink-0 rounded-8 py-3 px-5 duration-300 ${activeTab === key ? "bg-darkgreen25 text-white" : "bg-transparent text-white/70 hover:bg-darkgreen25 hover:text-white"}`}
                                >
                                    <TitleComponent size="base-semibold" className="text-inherit">{label}</TitleComponent>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className="grid lg:grid-cols-4 md:grid-cols-2 2xl:gag-6 gap-5">
                        {TeamData[activeTab].map((data, index) => (
                            <TeamCard key={index} data={data} />
                        ))}
                    </div>
                </div>
            </section>
            <PreFooterBanner
                heading="Join Our Team"
                description="We are always on the lookout for talented individuals who are enthusiastic about making a difference. Explore our career opportunities and join us in our mission to help people achieve their health and wellness goals."
                buttonText="Apply Now"
            />
        </>
    )
}

export default TeamPage;