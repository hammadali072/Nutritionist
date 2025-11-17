import { BlogData } from '../../Data';
import BLogCard from './blogCard';
import SectionTItle from '../sectionTItle/sectionTItle';

const BlogSection = () => {
    return (
        <section className='2xl:py-32 lg:py-24 py-12'>
            <div className="container-fluid">
                <SectionTItle
                    heading='Our Blogs'
                    description="Our blog is a treasure trove of informative and engaging articles written by our team of nutritionists, dietitians, and wellness experts. Here's what you can expect from our blog."
                />
                <div className='grid lg:grid-cols-2 2xl:gap-8 gap-5'>
                    {BlogData.map((data, index) => (
                        <BLogCard data={data} key={index} />
                    ))}
                </div>
            </div>
        </section>
    )
}

export default BlogSection;