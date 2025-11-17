import React from 'react'

import { Link } from 'react-router-dom';
import { ContactData, SocialData } from '../Data';

import HeaderInner from '../components/headerInner/headerInner';
import PreFooterBanner from '../components/preFooterBanner/preFooterBanner';
import FormInput from '../components/formInput/formInput';
import ThemeButton from "../components/themeBtn/themeBtn";

const ContactPage = () => {
    return (
        <div>
            <HeaderInner
                heading="Contact Us"
                description="We value your feedback, questions, and concerns at Nutritionist. Our dedicated team is here to assist you and provide the support you need on your nutritional journey. Please don't hesitate to reach out to us using any of the following contact methods" />
            <section>
                <div className="container">
                    <div className='flex md:flex-row flex-col justify-center lg:gap-10 gap-5 bg-darkgreen20 p-8 rounded-b-10 mb-10'>
                        {ContactData.map((item, index) => (
                            <div key={index} className='lg:w-1/4 flex flex-col gap-5 items-center bg-darkgreen25 rounded-lg p-7 duration-300 border border-darkgreen30 group hover:border-green70'>
                                <img className='size-8 object-contain' src={item.icon} alt="icon" />
                                <Link to={item.to} className='text-center text-white text-base 2xl:text-lg font-medium duration-300 hover:text-green70'>{item.text}</Link>
                            </div>
                        ))}
                    </div>
                    <div className='border border-green80 rounded-lg bg-green95 xl:p-20 md:p-14 sm:p-10 p-7 flex lg:flex-row flex-col xl:gap-12 gap-10'>
                        <form className='lg:w-1/2 w-full grid md:gap-7 gap-5'>
                            <div className='grid lg:grid-cols-2 md:gap-7 gap-5'>
                                <FormInput label="Full Name" name="name" type="text" placeholder="Enter Your Name" />
                                <FormInput label="Email" name="email" type="text" placeholder="Enter Your Email" />
                            </div>
                            <div>
                                <FormInput label="Phone Number" name="phone_no" type="tel" placeholder="Enter your Number" />
                            </div>
                            <div>
                                <div className='flex flex-col gap-2.5'>
                                    <label className='text-sm md:text-base 2xl:text-lg font-semibold'>Message</label>
                                    <textarea className="w-full h-[200px] outline-none bg-green90 rounded-md border border-green80 xl:p-5 p-4 text-sm md:text-base 2xl:text-lg font-medium text-grey40 resize-y" placeholder="Enter your Message" maxLength={250} />
                                </div>
                            </div>
                            <div>
                                <ThemeButton variant="primary" className='w-full'>Send Message</ThemeButton>
                            </div>
                        </form>
                        <div className='lg:w-1/2 w-full flex flex-col gap-7'>
                            <iframe className='w-full lg:h-full md:h-[400px] sm:h-[300px] h-52 rounded-md' src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24196.22093656893!2d-111.91936604612816!3d40.70640020197386!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x87528ace2b0246f5%3A0x492b0c437e9cceb8!2sSouth%20Salt%20Lake%2C%20UT%2C%20USA!5e0!3m2!1sen!2sbd!4v1724093902757!5m2!1sen!2sbd" />
                            <ul className="flex lg:justify-end justify-center gap-3.5">
                                {SocialData.map((item, index) => (
                                    <li key={index}>
                                        <Link to={item.to} className='relative xl:size-16 size-12 rounded-md bg-green70 flex justify-center items-center group hover:-translate-y-2.5 duration-300'>
                                            <img className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 xl:size-6 size-5 object-contain' src={item.icon} alt="icon" />
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>
            <PreFooterBanner
                heading="Are you ready to embark on a transformative journey towards better health and wellness?"
                description="Join us at Nutritionist and let us guide you on the path to a healthier and happier you."
                buttonText="Join Us Now"
            />
        </div>
    )
}

export default ContactPage
