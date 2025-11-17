import TitleComponent from '../titleComponent/titleComponent';

const ProcessCard = ({ data, index }) => {
    return (
        <div className='relative group'>
            <h1 className="absolute 2xl:-top-24 -top-16 left-0 2xl:text-[150px] md:text-8xl text-7xl leading-none font-bold leading-normal text-darkgreen40">{String(index + 1).padStart(2, '0')}</h1>
            <div className="h-full relative bg-green95 border border-green85 2xl:p-12 md:p-8 p-6 rounded-12 duration-300 group hover:-translate-y-1.5 hover:shadow-shadow2">
                <div className="flex items-center md:gap-4 2xl:mb-6 md:mb-5 mb-4 gap-2.5">
                    <div className="flex items-center justify-center 2xl:w-16 2xl:h-16 bg-green70 rounded-8 md:w-14 md:h-14 w-12 h-12">
                        <img className="2xl:w-10 2xl:h-10 object-contain md:w-8 md:h-8 w-6 h-6" src={data.image} alt="" />
                    </div>
                    <TitleComponent type="h4" className="text-grey15 flex-1">{data.heading}</TitleComponent>
                </div>
                <TitleComponent size="base-medium" className="text-grey20">{data.description}</TitleComponent>
            </div>
        </div>
    )
}

export default ProcessCard;