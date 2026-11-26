
import { Link } from "react-router-dom";

function Hotel({
  id,
  name,
  price,
  description,
  onEdit,
  onDelete
}) {
  return (
    <div className="hotel-card">
      <h2>{name}</h2>
      <p>Price: ₹{price}</p>
      <p>{description}</p>

      <div className="hotel-buttons">
        <Link
          to={`/hotel/${id}`}
          className="view-button"
        >
          View Details
        </Link>

        <button
          className="edit-button"
          onClick={onEdit}
        >
          Edit
        </button>

        <button
          className="delete-button"
          onClick={() => onDelete(id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

export default Hotel;
