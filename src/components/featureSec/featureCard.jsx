import TitleComponent from "../titleComponent/titleComponent";

const FeatureCard = ({ data }) => {
    return (
        <div className="md:py-10 md:px-12 p-8 bg-green95 border border-green85 md:rounded-12 rounded-10 duration-300 hover:shadow-shadow">
            <div className="flex items-center md:gap-4 2xl:mb-6 md:mb-5 mb-4 gap-2.5">
                <div className="flex items-center justify-center 2xl:w-16 2xl:h-16 bg-green70 rounded-8 md:w-14 md:h-14 w-12 h-12">
                    <img className="2xl:w-10 2xl:h-10 object-contain md:w-8 md:h-8 w-6 h-6" src={data.image} alt={`${data.heading} Icon`} />
                </div>
                <TitleComponent type="h4" className="text-grey15 flex-1">{data.heading}</TitleComponent>
            </div>
            <TitleComponent size="base-medium" className="text-grey20">{data.description}</TitleComponent>
        </div>
    )
}

export default FeatureCard;