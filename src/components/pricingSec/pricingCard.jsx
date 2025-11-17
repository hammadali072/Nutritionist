import { Link } from "react-router-dom";

import TitleComponent from "../titleComponent/titleComponent";
import ThemeButton from '../themeBtn/themeBtn'

const PricingCard = ({ data }) => {
    return (
        <div className="flex flex-col justify-between 2xl:p-12 lg:p-10 p-8 bg-green95 2xl:rounded-12 rounded-10 border border-green90 duration-300 hover:shadow-shadow2">
            <div>
                <TitleComponent type="h3" className="text-grey15">{data.heading}</TitleComponent>
                <TitleComponent size="base-medium" className="text-darkgreen15 mt-1">{data.text}</TitleComponent>
                <TitleComponent size="base-medium" className="text-grey15 2xl:my-10 lg:my-8 my-6">{data.description}</TitleComponent>
            </div>
            <div>
                <TitleComponent type="h2" className="text-darkgreen25">{data.price}<span className="text-sm md:text-base 2xl:text-lg font-medium text-grey20">{data.month}</span></TitleComponent>
                <Link to='/' className="2xl:mt-8 mt-6 flex">
                    <ThemeButton variant="primary" className="w-full">Choose Plan</ThemeButton>
                </Link>
            </div>
        </div>
    );
};

export default PricingCard;
