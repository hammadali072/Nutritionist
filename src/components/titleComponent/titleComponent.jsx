const getHeadingClasses = (type) => {
    switch (type) {
        case 'h1':
            return '2xl:text-6xl md:text-5xl text-4xl font-bold';
        case 'h2':
            return '2xl:text-5xl md:text-4xl text-[28px] font-semibold';
        case 'h3':
            return '2xl:text-3xl md:text-2xl text-lg font-semibold';
        case 'h4':
            return '2xl:text-2xl md:text-xl text-lg font-semibold';
        default:
            return '2xl:text-5xl md:text-4xl text-3lg font-semibold';
    }
};

const getParagraphClasses = (size) => {
    switch (size) {
        case 'base':
            return 'text-sm md:text-base 2xl:text-lg font-normal';
        case 'base-medium':
            return 'text-sm md:text-base 2xl:text-lg font-medium';
        case 'base-semibold':
            return 'text-sm md:text-base 2xl:text-lg font-semibold';
        case 'large':
            return 'text-base md:text-lg 2xl:text-xl font-normal';
        case 'large-medium':
            return 'text-base md:text-lg 2xl:text-xl font-medium';
        case 'large-semibold':
            return 'text-base md:text-lg 2xl:text-xl font-semibold';
        default:
            return 'text-lg';
    }
};

const TitleComponent = ({ type = 'p', size = 'base', children, className = '' }) => {
    const tagClass = type !== 'p' ? getHeadingClasses(type) : getParagraphClasses(size);

    const finalClass = `${tagClass} ${className}`.trim();
    const Tag = type;

    return <Tag className={finalClass}>{children}</Tag>;
};

export default TitleComponent;
