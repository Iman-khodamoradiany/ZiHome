export type Variant = 'Default' | 'Destructive' | 'outline' | 'secendary' | 'ghost' | 'link';

export type Size = 'sm' | 'default' | 'lg' | 'icon';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLElement> {
    variant?: Variant
    size?: Size
}