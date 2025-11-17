import React, { useState } from 'react'
import { BlogData2 } from '../Data';

import HeaderInner from '../components/headerInner/headerInner'
import TitleComponent from '../components/titleComponent/titleComponent';
import BlogCard2 from '../components/blogSec/blogCard2';

const BlogPage = () => {
    const tabs = ["All", "Weight Loss Tips", "Healthy Eating", "Fitness and Exercise", "Mindset and Motivation", "Recipes and Meal Planning"];
    const [activeTab, setActiveTab] = useState(tabs[0]);
    const blogData = (activeTab === "All") ? BlogData2 : BlogData2.filter(item => item.tag === activeTab);

    return (
        <>
            <HeaderInner
                heading="Our Blogs"
                description="Welcome to the Blog section of Nutritionist, your trusted source for insightful articles, tips, and expert advice on nutrition and wellness. Here, we strive to provide you with engaging and informative content that will inspire and empower you to make informed decisions about your health. Explore our blog to discover a wealth of resources that cover a wide range of topics related to nutrition, fitness, and overall well-being." />
            <section>
                <div className="container">
                    <div className='w-full p-8 bg-darkgreen20 rounded-b-10 mb-12 overflow-x-auto'>
                        <div className="flex xl:gap-4">
                            {tabs.map((item) => (
                                <button
                                    key={item}
                                    onClick={() => setActiveTab(item)}
                                    className={`flex-shrink-0 rounded-8 py-3 px-5 duration-300 ${activeTab === item ? "bg-darkgreen25 text-white" : "bg-transparent text-white/70 hover:bg-darkgreen25 hover:text-white"}`}
                                >
                                    <TitleComponent size="base-semibold" className="text-inherit">{item}</TitleComponent>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div className='lg:mb-36 sm:mb-24 mb-12 border border-green70 bg-green95 rounded-lg grid md:grid-cols-2'>
                        {blogData.map((data, index) => {
                            const borderDir = index % 2 !== 0 ? 'md:border-l md:border-l-green70' : ''
                            return <BlogCard2 key={index} props={data} className={borderDir} />
                        })}
                    </div>
                </div>
            </section>
        </>
    )
}

export default BlogPage
