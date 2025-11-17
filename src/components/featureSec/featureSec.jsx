import { FeatureData } from "../../Data";

import SectionTitle from "../sectionTItle/sectionTItle";
import FeatureCard from "./featureCard";

const FeatureSection = () => {
    return (
        <section>
            <div className="container-fluid">
                <SectionTitle
                    heading='Features'
                    description='Welcome to the Feature Section of Nutritionist, your ultimate destination for all things nutrition and wellness.'
                />
                <div className="grid lg:grid-cols-2 2xl:gap-8 gap-5">
                    {FeatureData.map((data, index) => (
                        <FeatureCard key={index} data={data} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default FeatureSection;