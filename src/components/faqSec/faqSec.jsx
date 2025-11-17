import React, { useState, useEffect, useRef } from 'react'

import { FAQData } from '../../Data'
import { PlusIcon } from '@phosphor-icons/react'
import TitleComponent from '../titleComponent/titleComponent'
import ThemeButton from '../themeBtn/themeBtn'

import favIcon from '../../assets/fav-icon.svg'

const FaqSec = () => {
    const [openAccordion, setOpenAccordion] = useState(null);
    const contentRefs = useRef([]);
    const [contentHeights, setContentHeights] = useState([]);

    const toggleCollapse = (index) => {
        setOpenAccordion(openAccordion === index ? null : index);
    };

    useEffect(() => {
        const heights = contentRefs.current.map(ref => ref?.scrollHeight || 0);
        setContentHeights(heights);
    }, [openAccordion]);

    return (
        <section className='lg:mb-36 sm:mb-24 mb-12'>
            <div className='container'>
                <div className='mx-auto max-w-[900px] text-center lg:mb-20 mb-12'>
                    <TitleComponent type='h2' className='text-grey15'>FAQ</TitleComponent>
                    <TitleComponent size='base-medium' className='mt-2.5 text-grey20'>We address commonly asked questions and provide comprehensive answers to help you navigate your way through your nutrition and wellness journey.</TitleComponent>
                </div>
                <div className='flex lg:flex-row flex-col items-start gap-12'>
                    <div className='lg:w-8/12 w-full lg:p-14 sm:p-10 p-7 bg-green95 border border-green85 rounded-lg'>
                        <div className='flex flex-col gap-5'>
                            {FAQData.map((item, index) => (
                                <div key={index} className='border-b border-green85 last:border-b-0 pb-5'>
                                    <div className='flex justify-between items-center gap-3 cursor-pointer group' onClick={() => toggleCollapse(index)}>
                                        <h5 className={`text-base md:text-lg 2xl:text-xl font-semibold duration-300 ${openAccordion === index ? "text-green70" : "text-grey15"}`}>{item.question}</h5>
                                        <div className={`flex-shrink-0 md:w-12 md:h-12 w-10 h-10 flex justify-center items-center rounded-lg duration-300 ${openAccordion === index ? "bg-green70" : " bg-darkgreen20"}`}>
                                            <PlusIcon className={`duration-300 ${openAccordion === index ? "rotate-45 text-darkgreen20" : "text-white"}`} size={16} weight='bold' />
                                        </div>
                                    </div>
                                    <div
                                        ref={(el) => (contentRefs.current[index] = el)}
                                        className={`overflow-hidden duration-500 ease-in-out`}
                                        style={{ height: openAccordion === index ? `${contentHeights[index]}px` : "0px" }}>
                                        <div className='mt-5'>
                                            <TitleComponent size='base-medium' className='text-grey20'>{item.answer}</TitleComponent>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className='lg:w-4/12 w-full bg-green95 border border-green85 rounded-lg px-7 lg:py-20 py-12 flex flex-col lg:gap-12 gap-7'>
                        <div className='flex justify-center'>
                            <img className='sm:w-28 sm:h-28 w-20 h-20 object-contain' src={favIcon} alt="img" />
                        </div>
                        <div className='flex flex-col text-center'>
                            <TitleComponent type='h4' className='darkgreen20'>Ask your question</TitleComponent>
                            <TitleComponent size='base-medium' className='text-grey20 mt-3 mb-5'>Feel Free to Ask questions on anytime</TitleComponent>
                            <ThemeButton variant="primary">Ask A Question</ThemeButton>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default FaqSec
