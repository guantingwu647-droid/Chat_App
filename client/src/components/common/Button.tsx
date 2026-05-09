type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
    children: React.ReactNode;
    customClassName?: string;
    variant?: keyof typeof VARIANTS;
    size?: keyof typeof SIZES;
};

const BASE_CLASSNAME =
    'font-bold rounded transition-colors duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-800 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-default';

const VARIANTS = {
    primary: 'bg-blue-500 text-white hover:bg-blue-500/80',
    secondary: 'bg-gray-500 text-white hover:bg-gray-500/80',
    danger: 'bg-red-500 text-white hover:bg-red-500/80',
    success: 'bg-green-500 text-white hover:bg-green-500/80',
    dark: 'bg-gray-800 text-white hover:bg-gray-800/80',
    light: 'bg-gray-200 text-gray-800 hover:bg-gray-200/80',
};

const SIZES = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-4 py-2 text-md',
    lg: 'px-6 py-3 text-lg',
};

const Button = ({
    children,
    customClassName,
    type,
    variant = 'primary',
    size = 'md',
    ...props
}: ButtonProps) => {
    const classname = [
        BASE_CLASSNAME,
        VARIANTS[variant],
        SIZES[size],
        customClassName,
    ].join(' ');

    return (
        <button className={classname} type={type} {...props}>
            {children}
        </button>
    );
};

export default Button;
