import Image from '../../assets/page-banner-img.webp';
import TitleComponent from '../titleComponent/titleComponent';

const HeaderInner = ({ heading, description }) => {
    return (
        <div className='2xl:pt-32 lg:pt-24 pt-12'>
            <div className="container">
                <div className="relative overflow-hidden flex flex-col items-center text-center 2xl:gap-5 gap-2.5 bg-green95 border border-green85 rounded-t-12 2xl:px-24 md:px-20 px-4 2xl:pb-24 md:pb-20 pb-8 2xl:pt-64 md:pt-48 pt-28">
                    <img className='absolute left-1/2 -translate-x-1/2 2xl:-top-12 md:-top-8 -top-4 2xl:w-[700px] md:w-[560px] w-96 h-auto object-contain' src={Image} alt="img" />
                    <TitleComponent type='h2' className='text-grey15'>{heading}</TitleComponent>
                    <TitleComponent size='base-medium' className='text-grey20'>{description}</TitleComponent>
                </div>
            </div>
        </div>
    )
}

export default HeaderInner;