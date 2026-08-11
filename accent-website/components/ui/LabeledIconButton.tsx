import React from 'react';

export type LabeledIconButtonVariant = 'white' | 'black';
export type LabeledIconButtonSize = 'M' | 'S';
export type LabeledIconButtonState = 'default' | 'loading' | 'disabled' | 'hover' | 'press';

export interface LabeledIconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: LabeledIconButtonVariant;
  size?: LabeledIconButtonSize;
  children: React.ReactNode;
  isLoading?: boolean;
  className?: string;
  withArrow?: boolean;
}

const LabeledIconButton: React.FC<LabeledIconButtonProps> = ({
  variant = 'black',
  size = 'M',
  children,
  isLoading = false,
  className = '',
  disabled,
  withArrow = false,
  ...props
}) => {
  const baseStyles =
    'group inline-flex items-center justify-between gap-3 rounded-full font-medium transition-all duration-200  text-p-small px-4 py-2 text-black';

  const variantStyles: Record<LabeledIconButtonVariant, string> = {
    white: 'bg-white text-black hover:bg-white/90 border border-black/30',
    black: 'text-white bg-black hover:bg-black/90  ',
  };

  const sizeStyles: Record<LabeledIconButtonSize, string> = {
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
      <span className="whitespace-nowrap transition-all duration-300 ease-out ">
        {isLoading ? 'Yüklənir...' : children}
      </span>
      {withArrow && !isLoading && (
        <span
          className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform duration-300 ease-out group-hover:scale-105 ${
            variant === 'black'
              ? 'bg-white text-black'
              : 'bg-black text-white'
          }`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="stroke-current"
          >
            <path
              d="M7 17L17 7"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9 7H17V15"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      )}
      {isLoading && (
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/80 text-black">
          <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </span>
      )}
    </button>
  );
};

export default LabeledIconButton;
