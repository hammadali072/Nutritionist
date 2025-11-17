const ThemeButton = ({ children, variant = "outline", className = "", ...props }) => {
    let variantClasses = "";

    if (variant === "primary") {
        variantClasses = "relative border-transparent bg-green70 text-grey15 before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-[110%] before:h-[110%] before:bg-white before:scale-0 before:duration-500 hover:before:scale-100 ";
    } else if (variant === "secondary") {
        variantClasses = "relative bg-green95 border-green85 text-grey15 before:content-[''] before:absolute before:top-1/2 before:left-1/2 before:-translate-x-1/2 before:-translate-y-1/2 before:w-[110%] before:h-[110%] before:bg-green70 before:scale-0 before:duration-500 hover:before:scale-100 ";
    }

    const baseClasses = "text-sm 2xl:text-lg font-semibold leading-normal py-3 2xl:py-3.5 px-4 2xl:px-6 border-2 rounded-8 overflow-hidden duration-300";

    return (
        <button {...props} className={`${baseClasses} ${variantClasses} ${className}`}>
            <span className="relative z-[2]">

                {children}
            </span>
        </button>
    );
};

export default ThemeButton;
