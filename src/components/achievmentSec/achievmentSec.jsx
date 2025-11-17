import { AchievmentData } from "../../Data";

import FeatureCard from "../featureSec/featureCard";
import SectionTitle from "../sectionTItle/sectionTItle";

const AchievementSection = () => {
    return (
        <section>
            <div className="container">
                <SectionTitle
                    heading="Company Achievements"
                    description="At Nutritionist, we take pride in our accomplishments and the positive impact we have made on the lives of our clients. Here are some of our notable achievements"
                />
                <div className="grid lg:grid-cols-2 2xl:gap-8 gap-5">
                    {AchievmentData.map((data, index) => (
                        <FeatureCard key={index} data={data} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default AchievementSection;