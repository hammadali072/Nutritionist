import React from 'react'

import { Link } from 'react-router-dom'
import TitleComponent from '../titleComponent/titleComponent'
import ThemeButton from '../themeBtn/themeBtn'

const BlogCard2 = ({ props, className }) => {
    return (
        <div className={`border-b border-b-green70 ${className} [&:nth-last-child(1)]:border-b-0 [&:nth-last-child(2)]:border-b-0 duration-300 group hover:bg-green85`}>
            <div className='border-b border-b-green70 sm:px-7 sm:pt-7 px-5 pt-5'>
                <div className='inline-flex'>
                    <TitleComponent type='h4' className='sm:py-2 py-1 border-b-4 border-b-green70'>{props.tag}</TitleComponent>
                </div>
                <div className='flex justify-end lg:mt-12 mt-8 rounded-tl-xl rounded-tr-xl'>
                    <img className='w-auto object-cover' src={props.img} alt={props.heading + props.description} />
                </div>
            </div>
            <div className='flex lg:flex-row flex-col sm:p-7 p-5'>
                <div className='lg:w-3/4'>
                    <Link to='/' className='2xl:text-2xl md:text-xl text-lg font-semibold duration-300 hover:text-green70'>{props.heading}</Link>
                    <TitleComponent size='base-medium' className='my-2.5 text-grey20 line-clamp-3'>{props.description}</TitleComponent>
                </div>
                <div className='lg:w-1/4 flex lg:justify-end lg:items-start'>
                    <ThemeButton variant="primary">Read More</ThemeButton>
                </div>
            </div>
        </div>
    )
}

export default BlogCard2
