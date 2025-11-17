import { Link } from "react-router-dom";
import { BookmarkSimpleIcon, HeartIcon } from "@phosphor-icons/react";

import TitleComponent from "../titleComponent/titleComponent";

const BLogCard = ({ data }) => {
    return (
        <div className="2xl:p-10 md:p-8 p-6 bg-green95 border border-green85 2xl:rounded-12 rounded-10 duration-300 group hover:shadow-shadow">
            <Link to={data.to} className="w-full rounded-12 overflow-hidden">
                <img className="scale-110 object-cover duration-300 group-hover:scale-125" src={data.image} alt={`${data.heading} ${data.description}`} />
            </Link>
            <TitleComponent size="base-medium" className="text-grey20 md:mt-10 mt-5 md:mb-1">{data.title}</TitleComponent>
            <Link to={data.to} className="2xl:text-2xl md:text-xl text-lg font-semibold text-grey15 duration:300 hover:text-green70">{data.heading}</Link>
            <TitleComponent size="base-medium" className="text-grey30 md:my-8 my-4">{data.description}</TitleComponent>
            <div className="flex flex-wrap items-center justify-between gap-6 bg-green97 border border-green-90 p-5 rounded-12">
                <div className="flex flex-row items-center gap-4">
                    <Link to='/' className="w-14 h-14 rounded-8 overflow-hidden">
                        <img className="w-full h-full object-cover" src={data.avatar} alt="Avatar" />
                    </Link>
                    <div className="flex flex-col">
                        <Link className="text-base md:text-lg 2xl:text-xl font-semibold text-darkgreen15" to='/'>{data.avatarHeading}</Link>
                        <TitleComponent size="base-medium" className="text-grey35">{data.avatarText}</TitleComponent>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center justify-center md:w-14 md:h-14 w-12 h-12 rounded-8 bg-green95 border border-green90 duration-300 group/icon hover:bg-green80">
                        <HeartIcon size={20} className="text-grey30 duration-300 group-hover/icon:text-darkgreen30" />
                    </div>
                    <div className="flex items-center justify-center md:w-14 md:h-14 w-12 h-12 rounded-8 bg-green95 border border-green90 duration-300 group/icon hover:bg-green80">
                        <BookmarkSimpleIcon size={20} className="text-grey30 duration-300 group-hover/icon:text-darkgreen30" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default BLogCard