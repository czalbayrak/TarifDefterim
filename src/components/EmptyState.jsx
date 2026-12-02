import { Link } from "react-router-dom";

function EmptyState({ title, message, linkText, linkTo }) {
  return (
    <div className="empty">
      <h3>{title}</h3>
      <p>{message}</p>
      {linkText && (
        <Link to={linkTo} className="btn">
          {linkText}
        </Link>
      )}
    </div>
  );
}

export default EmptyState;