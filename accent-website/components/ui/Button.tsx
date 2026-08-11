import React from 'react';

export type ButtonVariant = 'white' | 'black' | 'orange';
export type ButtonSize = 'M' | 'S';
export type ButtonState = 'default' | 'loading' | 'disabled' | 'hover' | 'press';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  isLoading?: boolean;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({
  variant = 'black',
  size = 'M',
  children,
  isLoading = false,
  className = '',
  disabled,
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-500 text-p-small px-4 py-2 text-black';

  const variantStyles: Record<ButtonVariant, string> = {
    white: 'bg-white text-black hover:bg-white/90',
    black: 'text-white bg-black hover:bg-black/80',
    orange: 'text-white bg-orange hover:bg-orange/90',
  };

  const sizeStyles: Record<ButtonSize, string> = {
    M: 'text-button',
    S: '',
  };

  const isDisabled = disabled || isLoading;
  const stateStyles = isDisabled
    ? 'opacity-50 cursor-not-allowed'
    : 'active:scale-95 cursor-pointer';

  return (
    <button
      className={`${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${stateStyles} ${className}`}
      disabled={isDisabled}
      {...props}
    >
      <span className="whitespace-nowrap">{isLoading ? 'Yüklənir...' : children}</span>
    </button>
  );
};

export default Button;
