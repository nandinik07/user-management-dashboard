import './ErrorMessage.css';

const ErrorMessage = ({ message, onRetry }) => (
  <div className="error-container">
    <p className="error-icon">⚠️</p>
    <p className="error-message">{message || 'Something went wrong'}</p>
    {onRetry && <button onClick={onRetry}>Retry</button>}
  </div>
);

export default ErrorMessage;