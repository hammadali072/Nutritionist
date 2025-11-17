import { CheckIcon, XIcon } from "@phosphor-icons/react";
import { PricingComparisonData } from "../../Data";

import TitleComponent from "../titleComponent/titleComponent";

const PricingComparisonTableSection = () => {
    const { features, plans } = PricingComparisonData;

    return (
        <section className="lg:py-36 sm:py-24 py-14">
            <div className="container">
                <div className="overflow-x-auto border border-green85 rounded-12 bg-green95 md:p-12 p-7">
                    <table className="min-w-full border-collapse text-left">
                        <thead>
                            <tr>
                                <th className="border-r border-green85">
                                    <TitleComponent size="base-medium" className="rounded-lg bg-darkgreen20 text-white xl:my-7 xl:mr-7 my-4 mr-4 lg:px-6 px-5 py-4">Features</TitleComponent>
                                </th>
                                {plans.map((plan, i) => (
                                    <th key={i} className="border-r last:border-r-0 border-green85">
                                        <TitleComponent size="base-medium" className="rounded-lg bg-darkgreen20 text-white xl:m-7 m-4 lg:px-6 px-5 py-4 text-center text-nowrap">{plan.title}</TitleComponent>
                                    </th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {features.map((feature, index) => (
                                <tr key={index} className="border-t first:border-t-0 border-green85 duration-300 group hover:bg-green90">
                                    <td className="lg:px-6 pr-4 py-4 text-green15 text-sm md:text-base 2xl:text-lg font-medium">{feature}</td>
                                    {plans.map((plan, i) => (
                                        <td key={i} className="lg:px-6 px-5 py-4 text-center border-l border-green85">
                                            <div className="flex justify-center">
                                                {plan.availability[index] ? (
                                                    <div className="lg:w-8 lg:h-8 w-6 h-6 flex justify-center items-center rounded bg-green70">
                                                        <CheckIcon className="text-grey15 inline" size={15} />
                                                    </div>
                                                ) : (
                                                    <div className="lg:w-8 lg:h-8 w-6 h-6 flex justify-center items-center rounded bg-green90">
                                                        <XIcon className="text-grey15 inline" size={15} />
                                                    </div>
                                                )}
                                            </div>
                                        </td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </section>
    )
}

export default PricingComparisonTableSection;