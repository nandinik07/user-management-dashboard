import './Button.css';

const Button = ({
  children,
  type = 'button',
  variant = 'primary', // Accepts: 'primary', 'secondary', 'danger', 'ghost'
  size = 'medium',     // Accepts: 'small', 'medium', 'large'
  onClick,
  disabled = false,
  className = '',
  ...rest
}) => {
  const baseClass = 'custom-btn';
  const variantClass = `btn-${variant}`;
  const sizeClass = `btn-${size}`;
  
  // Combine all classes, including any custom ones passed down
  const finalClassName = `${baseClass} ${variantClass} ${sizeClass} ${className}`.trim();

  return (
    <button
      type={type}
      className={finalClassName}
      onClick={onClick}
      disabled={disabled}
      {...rest}
    >
      {children}
    </button>
  );
};

export default Button;