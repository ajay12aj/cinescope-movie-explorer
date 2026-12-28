import { AlertCircle, RefreshCw } from "lucide-react";

const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="state-card error-card">
      <AlertCircle size={34} />
      <h2>Something went wrong</h2>
      <p>{message || "We could not load this content."}</p>

      {onRetry && (
        <button className="button button-primary" onClick={onRetry}>
          <RefreshCw size={16} />
          Try again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;