import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  MapPin,
  Pencil,
  Trash2,
  ExternalLink,
  ArrowUpRight,
  Heart,
} from 'lucide-react';

import { toggleFavorite } from '../feature/hotelsSlice';

function HotelCard({ hotel, onEdit, onDelete }) {
  const dispatch = useDispatch();

  const favorites = useSelector(
    (state) => state.hotels?.favorites ?? []
  );

  const isFavorite = favorites.includes(hotel.id);

  const mapUrl =
    hotel.latitude != null && hotel.longitude != null
      ? `https://www.google.com/maps?q=${hotel.latitude},${hotel.longitude}`
      : null;

  const handleFavorite = () => {
    dispatch(toggleFavorite(hotel.id));
  };

  return (
    <article className="hotel-card">
      <div className="hotel-card-image">
        {hotel.image ? (
          <img
            src={hotel.image}
            alt={hotel.title}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <div className="image-placeholder">🏨</div>
        )}

        <span className="hotel-card-tag">
          STAYSCAPE COLLECTION
        </span>

        <button
          type="button"
          className={`wishlist-btn ${isFavorite ? 'active' : ''}`}
          onClick={handleFavorite}
          title={isFavorite ? 'Remove from Wishlist' : 'Add to Wishlist'}
          aria-label={
            isFavorite
              ? 'Remove from Wishlist'
              : 'Add to Wishlist'
          }
          aria-pressed={isFavorite}
        >
          <Heart
            size={21}
            fill={isFavorite ? 'currentColor' : 'none'}
          />
        </button>

        <Link
          to={`/hotels/${hotel.id}`}
          className="hotel-image-link"
          aria-label={`View ${hotel.title} details`}
        >
          <ArrowUpRight size={20} />
        </Link>
      </div>

      <div className="hotel-card-content">
        <div className="hotel-card-heading">
          <span className="hotel-card-eyebrow">
            PREMIUM STAY
          </span>

          <h3>{hotel.title}</h3>
        </div>

        <p className="hotel-card-description">
          {hotel.description}
        </p>

        <div className="hotel-card-location">
          <MapPin size={16} />

          {mapUrl ? (
            <a
              href={mapUrl}
              target="_blank"
              rel="noreferrer"
            >
              View on Google Maps
              <ExternalLink size={14} />
            </a>
          ) : (
            <span>Location not available</span>
          )}
        </div>

        <div className="hotel-card-footer">
          <h3 className="hotel-price">
            ₹{Number(hotel.price).toLocaleString('en-IN')}
            <small> / night</small>
          </h3>

          <Link
            to={`/hotels/${hotel.id}`}
            className="details-btn"
          >
            View Details
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="hotel-card-actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => onEdit(hotel)}
            title="Edit hotel"
            aria-label="Edit hotel"
          >
            <Pencil size={17} />
          </button>

          <button
            type="button"
            className="icon-btn delete-icon"
            onClick={() => onDelete(hotel.id)}
            title="Delete hotel"
            aria-label="Delete hotel"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </article>
  );
}

export default HotelCard;