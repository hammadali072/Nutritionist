import TitleComponent from "../titleComponent/titleComponent";

const SectionTitle = ({ heading, description }) => {
    return (
        <div className="flex flex-col items-center gap-3 text-center 2xl:mb-20 max-w-[900px] mx-auto md:mb-14 mb-12">
            <TitleComponent type="h2" className="text-grey15">{heading}</TitleComponent>
            <TitleComponent size="base-medium" className="text-grey20">{description}</TitleComponent>
        </div>
    )
}

export default SectionTitle;