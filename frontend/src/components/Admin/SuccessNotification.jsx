import { useEffect } from "react";
import "./SuccessNotification.css";

const SuccessNotification = ({ message, isVisible, onClose }) => {
  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return (
    <div className="success-notification">
      <span className="success-icon">✓</span>
      <span className="success-message">{message}</span>
    </div>
  );
};

export default SuccessNotification;

