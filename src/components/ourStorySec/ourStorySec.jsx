import { OurStoryData } from "../../Data";
import SectionTitle from "../sectionTItle/sectionTItle";
import OurStoryCard from "./ourStoryCard";

const OurStorySec = () => {
    return (
        <section className="2xl:py-32 lg:py-24 py-12">
            <div className="container">
                <SectionTitle
                    heading="Our Story"
                    description="Welcome to Nutritionist, your partner in achieving optimal health through personalized nutrition coaching. Our certified nutritionists are here to guide you on your weight loss journey."
                />
                <div className="overflow-hidden border border-green70 rounded-lg ">
                    {OurStoryData.map((data, index) => (
                        <OurStoryCard key={index} data={data} reverse={index % 2 !== 0} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default OurStorySec;