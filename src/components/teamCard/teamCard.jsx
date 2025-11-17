import { Link } from 'react-router-dom';

import TitleComponent from '../titleComponent/titleComponent';

const TeamCard = ({ data }) => {
    return (
        <div>
            <div className="flex">
                <img className='relative -z-10 w-full h-auto object-cover rounded-12' src={data.image} alt="Team img" />
            </div>
            <div className="inline-block bg-green95 2xl:p-8 p-5 rounded-se-[20px] -mt-16 sm:min-w-fit min-w-60">
                <Link className='2xl:text-2xl md:text-xl text-lg font-semibold text-grey15'>{data.heading}</Link>
                <TitleComponent size='base-medium' className='text-grey30 mt-1'>{data.text}</TitleComponent>
            </div>
        </div>
    )
}

export default TeamCard;