import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { XIcon } from "@phosphor-icons/react";
import { MenuData } from "../../Data";

import TitleComponent from "../titleComponent/titleComponent";
import ThemeButton from "../themeBtn/themeBtn";

import abstractDesign from '../../assets/AbstractDesign.svg';
import arrowIcon from '../../assets/arrow-icon.svg';
import ballIcon from '../../assets/ball-icon.svg';
import brandLogo from '../../assets/brand-logo.svg';
import brandLogoDark from '../../assets/logo-dark.svg';
import menuIcon from '../../assets/menu-icon.svg';

const Header = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const toggleMenu = () => setMenuOpen((prev) => !prev);
    const location = useLocation();
    const navigation = useNavigate();

    useEffect(() => {
        setMenuOpen(false);
    }, [location.pathname]);

    return (
        <>
            <div className={`fixed w-full inset-y-0 bg-grey10/50 duration-300 ${menuOpen ? "opacity-100 z-50" : "opacity-0 -z-[1]"}`}>
                <div className={`w-[400px] max-w-full h-screen bg-white px-4 origin-left duration-300 ${menuOpen ? "translate-x-0" : "-translate-x-full"}`} >
                    <div className="flex justify-between items-center py-5">
                        <Link to='/'>
                            <img className="2xl:w-48 w-36 h-auto object-contain" src={brandLogoDark} alt="Nutritionist" />
                        </Link>
                        <XIcon className="text-grey20 cursor-pointer duration-300 hover:text-primary" size={24} weight="bold" onClick={toggleMenu} />
                    </div>
                    <ul className="flex flex-col gap-2">
                        {MenuData.slice(0, 6).map((item, index) => (
                            <li key={index}>
                                <Link className={`text-sm sm:text-base 2xl:text-lg font-semibold ${location.pathname === item.to ? "text-green70" : "text-grey20 hover:text-green70"} duration-300`} to={item.to}>{item.text}</Link>
                            </li>
                        ))}
                    </ul>
                    <ThemeButton variant="primary" onClick={() => { navigation('/contact') }} className="w-full mt-5">Contact Us</ThemeButton>
                </div>
            </div>
            <div className="bg-darkgreen15">
                <div className="relative pt-10 pb-3.5 md:py-3.5 overflow-hidden">
                    <div className="container-fluid">
                        <div className="py-2 bg-darkgreen20 rounded-6 visible md:overflow-hidden border border-darkgreen25">
                            <div className="flex items-center justify-center gap-3 sm:gap-5">
                                <div className="flex items-center gap-2">
                                    <img className="w-5 h-5 2xl:w-6 2xl:h-6 object-contain" src={ballIcon} alt="Arrow Icon" />
                                    <TitleComponent size="base-medium" className="text-white">Join Our Personalized Nutrition Demo For Free</TitleComponent>
                                </div>
                                <img className="w-5 h-5 2xl:w-6 2xl:h-6 object-contain" src={arrowIcon} alt="Arrow Icon" />
                            </div>
                        </div>
                    </div>
                    <img className="absolute -left-14 md:left-5 lg:left-10 -bottom-4 md:rotate-0 -rotate-45 md:top-1/2 md:-translate-y-1/2 w-32 lg:w-48 h-auto" src={abstractDesign} alt="Abstract Design img" />
                    <img className="absolute -right-14 md:right-5 lg:right-10 -bottom-4 md:rotate-0 rotate-12  md:top-1/2 md:-translate-y-1/2 w-32 lg:w-48 h-auto" src={abstractDesign} alt="Abstract Design img" />
                </div>
                <header className="py-4 2xl:py-5 border-t border-darkgreen25">
                    <div className="container-fluid">
                        <div className="flex items-center justify-between">
                            <Link to='/'>
                                <img className="w-36 2xl:w-48 h-auto object-contain" src={brandLogo} alt="Nutritionist" />
                            </Link>
                            <nav className="hidden md:flex items-center gap-10">
                                <ul className="flex items-center gap-6">
                                    {MenuData.slice(0, 6).map((item, index) => (
                                        <li key={index}>
                                            <Link className={`text-sm 2xl:text-lg font-semibold ${location.pathname === item.to ? "text-green70" : "text-white hover:text-green70"} duration-300`} to={item.to}>{item.text}</Link>
                                        </li>
                                    ))}
                                </ul>
                                <ThemeButton variant="primary" onClick={() => { navigation('/contact') }}>Contact Us</ThemeButton>
                            </nav>
                            <div className="flex md:hidden">
                                <img className="w-8 h-8 object-contain" src={menuIcon} alt="Menu Icon" onClick={toggleMenu} />
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        </>
    )
}

export default Header;