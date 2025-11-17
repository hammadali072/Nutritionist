import TitleComponent from '../titleComponent/titleComponent';

import quoteIcon from '../../assets/quote-icon.svg';

const TestimonialCard = ({ data }) => {
    return (
        <div className='border border-green90 rounded-12 overflow-hidden duration-300 group hover:shadow-shadow'>
            <div className='flex flex-col 2xl:gap-12 gap-10 2xl:p-10 lg:p-8 p-6'>
                <img className='2xl:w-10 2xl:h-10 w-8 h-8 object-contain' src={quoteIcon} alt="Quote Icon" />
                <TitleComponent size='base-medium' className='text-grey20'>{data.description}</TitleComponent>
            </div>
            <div className="flex items-center 2xl:gap-3 gap-2.5 2xl:py-8 2xl:px-10 lg:py-5 lg:px-8 py-4 px-6 bg-green95">
                <img className='2xl:w-14 2xl:h-14 lg:w-12 lg:h-12 w-10 h-10 object-cover 2xl:rounded-8 rounded-6' src={data.avatar} alt="Avatar" />
                <TitleComponent size='base-semibold' className='text-darkgreen15'>{data.name}</TitleComponent>
            </div>
        </div>
    )
}

export default TestimonialCard;