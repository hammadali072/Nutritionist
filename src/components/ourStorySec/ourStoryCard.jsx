import TitleComponent from "../titleComponent/titleComponent";

const OurStoryCard = ({ data, reverse }) => {
    return (
        <div className={`flex flex-col lg:flex-row ${reverse ? 'lg:flex-row-reverse' : ''}`}>
            <div className={`lg:w-1/2 flex ${reverse ? 'lg:border-l-4 2xl:border-l-8' : 'lg:border-r-4 2xl:border-r-8'} border-b-8 lg:border-b-0 border-green70`}>
                <img className="w-full object-cover" src={data.image} alt="Transformation Image" />
            </div>
            <div className={`lg:w-1/2 bg-[#F6FBE9] border-x border-x-green70 ${reverse ? '2xl:border-r-8 lg:border-r-4 lg:text-right' : '2xl:border-l-8 lg:border-l-4'} border-x-0 2xl:p-20 lg:p-14 sm:p-8 p-5`}>
                <div className="inline-flex">
                    <TitleComponent type="h3" className="text-darkgreen15 border-b-[3px] border-green70 md:pb-2 pb-1">{data.heading}</TitleComponent>
                </div>
                <TitleComponent size="base-medium" className="text-grey15 2xl:my-10 lg:my-8 my-5">{data.description}</TitleComponent>
                <TitleComponent size="base-medium" className="text-grey20">{data.date}</TitleComponent>
            </div>
        </div>
    );
};

export default OurStoryCard;
