
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  Heart,
  ArrowLeft,
  ArrowUpRight,
  Trash2,
  MapPin,
} from 'lucide-react';

import { removeFavorite } from '../feature/hotelsSlice';
import Seo from '../components/Seo';

function WishlistPage() {
  const dispatch = useDispatch();

  const hotels = useSelector(
    (state) => state.hotels?.hotels ?? []
  );

  const favorites = useSelector(
    (state) => state.hotels?.favorites ?? []
  );

  const favoriteHotels = hotels.filter((hotel) =>
    favorites.includes(hotel.id)
  );

  const handleRemove = (hotelId) => {
    dispatch(removeFavorite(hotelId));
  };

  return (
    <main className="wishlist-page">
      <Seo
        title="My Wishlist"
        description="Explore your favorite hotels saved in your StayScape wishlist."
      />

      {/* HEADER */}

      <header className="wishlist-header">
        <Link to="/" className="wishlist-brand">
          StayScape<span>.</span>
        </Link>

        <Link to="/" className="wishlist-back-link">
          <ArrowLeft size={17} />
          Back to Hotels
        </Link>
      </header>

      {/* WISHLIST HERO */}

      <section className="wishlist-hero">
        <span className="wishlist-eyebrow">
          <Heart size={15} />
          YOUR PERSONAL COLLECTION
        </span>

        <h1>
          My <span>Wishlist.</span>
        </h1>

        <p>
          Your favorite stays, all in one beautiful place.
        </p>

        <div className="wishlist-total">
          <Heart size={18} />
          {favoriteHotels.length} Saved Hotels
        </div>
      </section>

      {/* WISHLIST CONTENT */}

      <section className="wishlist-content">
        {favoriteHotels.length > 0 ? (
          <div className="wishlist-grid">
            {favoriteHotels.map((hotel) => (
              <article
                className="wishlist-card"
                key={hotel.id}
              >
                <div className="wishlist-card-image">
                  {hotel.image ? (
                    <img
                      src={hotel.image}
                      alt={hotel.title}
                    />
                  ) : (
                    <div className="wishlist-image-placeholder">
                      🏨
                    </div>
                  )}

                  <span className="wishlist-card-tag">
                    SAVED STAY
                  </span>
                </div>

                <div className="wishlist-card-body">
                  <span className="wishlist-card-eyebrow">
                    PREMIUM COLLECTION
                  </span>

                  <h2>{hotel.title}</h2>

                  <p>{hotel.description}</p>

                  <div className="wishlist-location">
                    <MapPin size={15} />
                    <span>
                      {hotel.latitude != null &&
                      hotel.longitude != null
                        ? 'Location available'
                        : 'Location not available'}
                    </span>
                  </div>

                  <div className="wishlist-card-footer">
                    <div className="wishlist-price">
                      ₹
                      {Number(hotel.price).toLocaleString('en-IN')}
                      <small> / night</small>
                    </div>

                    <Link
                      to={`/hotels/${hotel.id}`}
                      className="wishlist-details-btn"
                    >
                      View Details
                      <ArrowUpRight size={16} />
                    </Link>
                  </div>

                  <button
                    type="button"
                    className="wishlist-remove-btn"
                    onClick={() => handleRemove(hotel.id)}
                  >
                    <Trash2 size={15} />
                    Remove from Wishlist
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="wishlist-empty">
            <div className="wishlist-empty-icon">
              <Heart size={38} />
            </div>

            <span>NOTHING SAVED YET</span>

            <h2>Your wishlist is waiting.</h2>

            <p>
              Explore our hotel collection and save the
              stays you love. They will appear here.
            </p>

            <Link to="/" className="wishlist-explore-btn">
              Explore Hotels
              <ArrowUpRight size={17} />
            </Link>
          </div>
        )}
      </section>

      {/* FOOTER */}

      <footer className="wishlist-footer">
        <Link to="/" className="wishlist-footer-brand">
          StayScape<span>.</span>
        </Link>

        <p>
          FIND YOUR STAY. CREATE YOUR STORY.
        </p>
      </footer>
    </main>
  );
}

export default WishlistPage;
