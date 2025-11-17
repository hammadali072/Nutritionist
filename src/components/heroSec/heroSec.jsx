import { Link } from 'react-router-dom';

import TitleComponent from '../titleComponent/titleComponent';
import ThemeButton from '../themeBtn/themeBtn';

import heroImage from '../../assets/hero-img.webp';
import Author1 from '../../assets/author1.webp';
import Author2 from '../../assets/author2.webp';
import Author3 from '../../assets/author3.webp';

const HeroSection = () => {
    const authors = [Author1, Author2, Author3];
    return (
        <div className="grid lg:grid-cols-2 items-center 2xl:gap-12 2xl:pb-32 lg:pb-24 pb-12 lg:gap-10">
            <div className="flex h-full relative">
                <img className='w-full lg:rounded-ee-[50px] rounded-b-3xl object-cover' src={heroImage} alt="Hero img" />
                <div className='lg:hidden block absolute left-1/2 -translate-x-1/2 -bottom-12 text-center'>
                    <ul className="inline-flex items-center 2xl:py-2 2xl:px-2.5 border border-green70 bg-green97 rounded-full py-[6px] px-2">
                        {authors.map((author, index) => (
                            <li key={index} className={index !== 0 ? '-ml-5' : ''}>
                                <img
                                    className="2xl:w-12 2xl:h-12 rounded-full duration-300 hover:-translate-y-2 hover:z-10 w-10 h-10"
                                    src={author}
                                    alt="Author img"
                                />
                            </li>
                        ))}
                    </ul>
                    <TitleComponent size='large-semibold' className='text-darkgreen20'><span className='font-bold text-darkgreen40'>430+</span> Happy Customers</TitleComponent>
                </div>
            </div>
            <div className="flex flex-col lg:pt-5 pt-20 lg:pr-4 lg:px-0 px-4 lg:text-left text-center lg:items-start items-center">
                <div className="inline-flex">
                    <TitleComponent type='h3' className='text-darkgreen15 border-b-[3px] border-green70 pb-2'>Transform Your ❤️ Health with</TitleComponent>
                </div>
                <TitleComponent type='h1' className='2xl:mt-3 2xl:mb-5 mt-2.5 mb-4 text-darkgreen15'>Personalized Nutrition Coaching</TitleComponent>
                <TitleComponent size='base' className='text-grey20'>
                    Welcome to Nutritionist, your partner in achieving optimal health through personalized nutrition coaching. Our certified nutritionists are here to guide you on your weight loss journey, providing customized plans and ongoing support. Start your transformation today and experience the power of personalized nutrition coaching.
                </TitleComponent>
                <div className="flex items-center gap-5 2xl:mt-12 2xl:mb-16 lg:mt-10 lg:mb-12 mt-8">
                    <ThemeButton variant='primary'>Get Starter Today</ThemeButton>
                    <ThemeButton variant='secondary'>Book a Demo</ThemeButton>
                </div>
                <div className='lg:flex hidden items-center gap-2'>
                    <ul className="flex items-center 2xl:py-2 2xl:px-2.5 border border-green70 rounded-full py-[6px] px-2">
                        {authors.map((author, index) => (
                            <li key={index} className={index !== 0 ? '-ml-5' : ''}>
                                <img
                                    className="2xl:w-12 2xl:h-12 w-10 h-10 rounded-full duration-300 hover:-translate-y-2 hover:z-10"
                                    src={author}
                                    alt="Author Img"
                                />
                            </li>
                        ))}
                    </ul>
                    <TitleComponent size='large-semibold' className='mt-1 text-darkgreen20'><span className='font-bold text-darkgreen40'>430+</span> Happy Customers</TitleComponent>
                </div>
            </div>
        </div>
    )
}

export default HeroSection;