import clsx from "clsx";
import { ButtonProps, Size, Variant } from "./Button.types";

export const Button: React.FC<ButtonProps> = ({
    variant = 'Default',
    size = 'default',
    className,
    children,
    ...props
}) => {
    const base = 'flex justify-center items-center gap-2 rounded-md transition-all duraction-500';

    const variants: Record<Variant, string> = {
        Default: 'bg-primary-500 text-white hover:text-black',
        Destructive: 'bg-red-500 hover:bg-red-800',
        ghost: 'bg-yellow-500 hover:bg-yellow-800',
        link: 'bg-green-500 hover:bg-green-800',
        outline: 'bg-blue-500 hover:bg-blue-800',
        secendary: 'bg-secondary'
    }

    const sizes: Record<Size, string> = {
        default: 'h-9 px-4 py-2',
        icon: 'size-9 rounded-md',
        lg: 'h-10 px-6 text-base',
        sm: 'h-8 px-3 text-sm'
    }

    return (
        <button className={clsx(base, variants[variant], sizes[size], className)}
            {...props}>
            {children}
        </button>
    )
}