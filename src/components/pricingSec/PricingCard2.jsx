import { Link } from "react-router-dom";

import TitleComponent from "../titleComponent/titleComponent";
import ThemeButton from "../themeBtn/themeBtn";

const PricingCard2 = ({ data }) => {
    return (
        <div className="h-fit 2xl:p-10 p-8 bg-green95 rounded-12 border border-green85 duration-300 group hover:shadow-shadow">
            <div className="2xl:mb-10 mb-8">
                <TitleComponent type="h3" className="text-grey15">{data.heading}</TitleComponent>
                <TitleComponent size="base-medium" className="text-darkgreen15 mt-1">{data.text}</TitleComponent>
            </div>
            <ul className="bg-green90 rounded-10">
                {data.features.map((feature, index) => (
                    <li key={index} className={`2xl:py-5 py-3 2xl:px-6 px-4 ${index !== data.features.length - 1 ? "border-b border-green80" : ""}`}>
                        <TitleComponent size="base-medium" className="text-darkgreen15 mt-1">{feature}</TitleComponent>
                    </li>
                ))}
            </ul>
            {data.description && <TitleComponent size="base-medium" className="text-white mt-4 py-4 px-5 bg-darkgreen20 rounded-8">{data.description}</TitleComponent>}
            <div className="2xl:mt-10 mt-8">
                <TitleComponent type="h2" className="text-darkgreen25">{data.price}<span className="text-sm md:text-base 2xl:text-lg font-medium text-grey20">{data.month}</span></TitleComponent>
                <Link to='/' className="2xl:mt-8 mt-6 flex">
                    <ThemeButton variant="primary" className="w-full">Choose Plan</ThemeButton>
                </Link>
            </div>
        </div>
    )
}

export default PricingCard2;