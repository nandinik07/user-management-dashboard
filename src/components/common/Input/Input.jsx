import { forwardRef } from 'react';
import './Input.css';

const Input = forwardRef(({ label, error, className = '', ...rest }, ref) => {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <input 
        ref={ref} 
        className={`custom-input ${error ? 'input-error' : ''} ${className}`} 
        {...rest} 
      />
      {error && <span className="error-text">{error}</span>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;