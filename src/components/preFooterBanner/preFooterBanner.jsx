import { Link } from 'react-router-dom';

import ThemeButton from '../themeBtn/themeBtn';
import TitleComponent from '../titleComponent/titleComponent';

import vectorImage from '../../assets/AbstractDesign.svg';
import vectorImage2 from '../../assets/AbstractDesign2.webp';

const PreFooterBanner = ({ heading, description, buttonText }) => {
    return (
        <section className='2xl:py-32 lg:py-24 py-12'>
            <div className="container">
                <div className="flex md:flex-row flex-col items-center 2xl:gap-28 md:gap-20 gap-5 justify-between bg-green95 border border-green85 rounded-12 2xl:p-20 md:p-14 p-10 relative overflow-hidden">
                    <img className='absolute md:-top-8 -top-5 md:-left-14 -left-10 rotate-20 md:w-60 w-40 h-auto' src={vectorImage} alt="Abstract Design" />
                    <img className='absolute md:-bottom-12 -bottom-5 -right-8 md:w-40 w-32 h-auto' src={vectorImage2} alt="Abstract Design" />
                    <div className="flex flex-col 2xl:gap-3 gap-2.5 flex-1 relative z-10 md:text-left text-center">
                        <TitleComponent type='h3' className='text-grey15'>{heading}</TitleComponent>
                        <TitleComponent size='base-medium' className='text-grey20'>{description}</TitleComponent>
                    </div>
                    <Link to='/' className='md:w-auto w-full relative z-10'>
                        <ThemeButton variant='primary' className='md:w-auto w-full'>{buttonText}</ThemeButton>
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default PreFooterBanner;