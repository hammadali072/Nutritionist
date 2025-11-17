import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ContactData, MenuData } from '../../Data';

import TitleComponent from '../titleComponent/titleComponent';

import brandLogo from '../../assets/brand-logo.svg';
import arrowIcon from '../../assets/arrow-icon.svg';

const Footer = () => {
    const location = useLocation();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }

    return (
        <footer className="bg-darkgreen15 py-8 md:py-10 2xl:py-12">
            <div className="container-fluid">
                <div className="flex items-center justify-between gap-5 flex-wrap">
                    <div className='flex items-center lg:w-auto w-full justify-between'>
                        <Link to='/'>
                            <img className="w-36 2xl:w-48 h-auto object-contain" src={brandLogo} alt=" Brand Logo" />
                        </Link>
                        <div className="flex lg:hidden items-center gap-2" onClick={scrollTop}>
                            <TitleComponent size='base-semibold' className='sm:block hidden text-white'>Got To Top</TitleComponent>
                            <div className="flex items-center justify-center w-10 h-10 rounded-full bg-darkgreen20 border border-transparent group hover:border-green85 duration-300">
                                <img className='w-4 h-4 object-contain -rotate-90' src={arrowIcon} alt="Arrow Icon" />
                            </div>
                        </div>
                    </div>
                    <ul className="flex items-center gap-6 flex-wrap">
                        {MenuData.map((item, index) => (
                            <li key={index}>
                                <Link className="text-sm 2xl:text-lg font-semibold text-white duration-300 hover:text-green70" to={item.to}>
                                    {item.text}
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <li className="hidden lg:flex items-center 2xl:gap-5 gap-4 cursor-pointer" onClick={scrollTop}>
                        <TitleComponent size='base-semibold' className='text-white'>Got To Top</TitleComponent>
                        <div className="flex items-center justify-center w-12 2xl:w-14 h-12 2xl:h-14 rounded-full bg-darkgreen20 border border-transparent group hover:border-green85 duration-300">
                            <img className='2xl:w-8 2xl:h-8 w-6 h-6 object-contain -rotate-90' src={arrowIcon} alt="Arrow Icon" />
                        </div>
                    </li>
                </div>
                <div className="flex flex-col md:flex-row items-center justify-between flex-wrap gap-5 p-5 md:py-3 2xl:py-4 md:px-4 2xl:px-5 bg-darkgreen20 border border-darkgreen25 rounded-6 mt-8 md:mt-10 2xl:mt-12">
                    <ul className='flex flex-col md:flex-row items-center gap-4 w-full md:w-auto'>
                        {ContactData.map((item, index) => (
                            <li key={index} className='w-full md:w-auto'>
                                <Link className='flex items-center justify-center gap-[6px] p-3 border border-darkgreen25 rounded-6 text-white w-full md:w-auto duration-300 hover:border-green70 hover:text-green70' to={item.to}>
                                    <img className='w-5 2xl:w-6 h-5 2xl:h-6 object-contain' src={item.icon} alt="" />
                                    <TitleComponent size='base-semibold' className='duration-300'>{item.text}</TitleComponent>
                                </Link>
                            </li>
                        ))}
                    </ul>
                    <TitleComponent size='base-semibold' className='text-white'>© 2025 <Link to='/' className='hover:text-green70'>Nutritionist</Link>. All rights reserved.</TitleComponent>
                </div>
            </div>
        </footer>
    )
}

export default Footer;