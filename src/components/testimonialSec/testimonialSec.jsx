import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { TestimonialData } from '../../Data';

import SectionTitle from "../sectionTItle/sectionTItle";
import TestimonialCard from './testimonialCard';

import './testimonialSec.css';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const TestimonialSection = () => {
    return (
        <section>
            <div className="container-fluid">
                <SectionTitle
                    heading='Our Testimonials'
                    description="Our satisfied clients share their success stories and experiences on their journey to better health and well-being."
                />
                <Swiper
                    className='testimonial-swiper'
                    modules={[Autoplay, Navigation, Pagination]}
                    spaceBetween={20}
                    slidesPerView={3}
                    loop={true}
                    autoplay={{
                        delay: 3000
                    }}
                    navigation={{
                        nextEl: '.swiper-button-next-custom',
                        prevEl: '.swiper-button-prev-custom',
                    }}
                    pagination={{
                        el: '.swiper-pagination-custom',
                        clickable: true,
                    }}
                    breakpoints={{
                        992: {
                            slidesPerView: 3,
                        },
                        768: {
                            slidesPerView: 2,
                        },
                        0: {
                            slidesPerView: 1,
                        },
                    }}
                >
                    {TestimonialData.map((data, index) => (
                        <SwiperSlide key={index}>
                            <TestimonialCard data={data} />
                        </SwiperSlide>
                    ))}
                </Swiper>
                <div className="flex justify-center items-center 2xl:gap-8 2xl:mt-12 gap-5 mt-10">
                    <button className="swiper-button-prev-custom flex justify-center items-center 2xl:w-14 2xl:h-14 bg-green95 border border-green90 rounded-8 size-12 duration-300 group hover:bg-green80">
                        <CaretLeftIcon className='text-grey30 duration-300 group-hover:text-darkgreen30' size={22} />
                    </button>
                    <div className="swiper-pagination-custom" />
                    <button className="swiper-button-next-custom flex justify-center items-center 2xl:w-14 2xl:h-14 bg-green95 border border-green90 rounded-8 size-12 duration-300 group hover:bg-green80">
                        <CaretRightIcon className='text-grey30 duration-300 group-hover:text-darkgreen30' size={22} />
                    </button>
                </div>
            </div>
        </section>
    )
}

export default TestimonialSection;