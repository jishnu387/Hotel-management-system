import { useMemo } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle2,
  Utensils,
  UserCheck,
  Sparkles,
  Heart,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';

import { toggleFavorite } from '../feature/hotelsSlice';
import Seo from '../components/Seo';

const FALLBACK_HERO =
  'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1600';

function toList(value) {
  if (Array.isArray(value)) {
    return value.map((v) => String(v).trim()).filter(Boolean);
  }
  if (typeof value === 'string') {
    return value
      .split(',')
      .map((v) => v.trim())
      .filter(Boolean);
  }
  return [];
}

function HotelDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const hotels = useSelector((state) => {
    if (Array.isArray(state.hotels?.hotels)) return state.hotels.hotels;
    if (Array.isArray(state.hotels?.items)) return state.hotels.items;
    if (Array.isArray(state.hotels)) return state.hotels;
    return [];
  });

  const favorites = useSelector((state) => state.hotels?.favorites ?? []);

  const hotel = useMemo(() => {
    if (!Array.isArray(hotels)) return null;
    return (
      hotels.find((item) => String(item?.id) === String(id)) ??
      hotels[Number(id) - 1] ??
      null
    );
  }, [hotels, id]);

  if (!hotel) {
    return (
      <main
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(180deg, #faf6ef 0%, #f3ece0 100%)',
          color: '#1f1a15',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
        }}
      >
        <div
          style={{
            maxWidth: '520px',
            width: '100%',
            textAlign: 'center',
            padding: '40px 32px',
            borderRadius: '24px',
            background: '#fffdf9',
            border: '1px solid rgba(180, 130, 58, 0.28)',
            boxShadow: '0 20px 50px -20px rgba(24, 21, 18, 0.18)',
          }}
        >
          <span
            style={{
              fontSize: '0.75rem',
              fontWeight: 700,
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              color: '#9c6f32',
            }}
          >
            STAYSCAPE COLLECTION
          </span>
          <h2 style={{ margin: '10px 0 8px', fontSize: '1.8rem' }}>
            Stay Not Found
          </h2>
          <p style={{ margin: '0 0 24px', color: '#5c4d3c', lineHeight: 1.6 }}>
            We couldn&apos;t locate a property matching ID <strong>#{id}</strong>.
          </p>
          <Link
            to="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 22px',
              borderRadius: '999px',
              background: 'linear-gradient(135deg, #1f1a15, #342a20)',
              color: '#f5dfb8',
              textDecoration: 'none',
              fontWeight: 600,
              fontSize: '0.9rem',
            }}
          >
            <ArrowLeft size={16} />
            Back to All Stays
          </Link>
        </div>
      </main>
    );
  }

  const isFavorite = favorites.includes(hotel.id);

  const locationLine = [hotel.address, hotel.city, hotel.state, hotel.location]
    .filter(Boolean)
    .filter((part, idx, arr) => arr.indexOf(part) === idx)
    .join(', ');

  const mapUrl =
    hotel.latitude != null && hotel.longitude != null
      ? `https://www.google.com/maps?q=${hotel.latitude},${hotel.longitude}`
      : locationLine
        ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
            `${hotel.title} ${locationLine}`
          )}`
        : null;

  const facilities = toList(hotel.facilities ?? hotel.amenities);
  const dining = toList(hotel.foodFacilities ?? hotel.food ?? hotel.dining);

  const priceNum = Number(String(hotel.price ?? 0).replace(/[^0-9.]/g, '')) || 0;

  return (
    <main
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #faf6ef 0%, #f3ece0 100%)',
        color: '#1f1a15',
        paddingBottom: '72px',
      }}
    >
      <Seo
        title={`${hotel.title} | StayScape`}
        description={hotel.description || 'Luxury stay details on StayScape.'}
      />

      {/* Luxury Top Bar */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 20,
          background: 'rgba(22, 18, 14, 0.9)',
          backdropFilter: 'blur(12px)',
          borderBottom: '1px solid rgba(212, 163, 106, 0.25)',
        }}
      >
        <div
          style={{
            maxWidth: '1140px',
            margin: '0 auto',
            padding: '14px 24px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              type="button"
              onClick={() => navigate(-1)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 15px',
                borderRadius: '999px',
                border: '1px solid rgba(212, 163, 106, 0.45)',
                background: 'rgba(255, 255, 255, 0.06)',
                color: '#f5dfb8',
                fontSize: '0.84rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <ArrowLeft size={15} />
              Back
            </button>

            <Link
              to="/"
              style={{
                color: '#fffdf9',
                textDecoration: 'none',
                fontWeight: 700,
                fontSize: '1.25rem',
                letterSpacing: '-0.02em',
              }}
            >
              StayScape<span style={{ color: '#d4a36a' }}>.</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleFavorite(hotel.id))}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '999px',
              border: '1px solid rgba(212, 163, 106, 0.55)',
              background: isFavorite
                ? 'linear-gradient(135deg, #c89d6c, #9c6f32)'
                : 'rgba(255, 255, 255, 0.08)',
              color: isFavorite ? '#19140f' : '#f5dfb8',
              fontSize: '0.84rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            <Heart
              size={15}
              fill={isFavorite ? 'currentColor' : 'none'}
            />
            <span>{isFavorite ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
          </button>
        </div>
      </header>

      <div style={{ maxWidth: '1140px', margin: '0 auto', padding: '28px 24px 0' }}>
        {/* Hero Image Showcase */}
        <div
          style={{
            position: 'relative',
            borderRadius: '26px',
            overflow: 'hidden',
            boxShadow: '0 24px 60px -20px rgba(24, 21, 18, 0.28)',
            border: '1px solid rgba(180, 130, 58, 0.28)',
            backgroundColor: '#1b1612',
          }}
        >
          <img
            src={hotel.image || FALLBACK_HERO}
            alt={hotel.title}
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_HERO) {
                e.currentTarget.src = FALLBACK_HERO;
              }
            }}
            style={{
              width: '100%',
              height: '440px',
              objectFit: 'cover',
              display: 'block',
            }}
          />

          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(16,13,10,0.12) 0%, rgba(16,13,10,0.68) 100%)',
            }}
          />

          <div
            style={{
              position: 'absolute',
              top: '20px',
              left: '20px',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              padding: '7px 14px',
              borderRadius: '999px',
              background: 'rgba(22, 18, 14, 0.78)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(212, 163, 106, 0.45)',
              color: '#f5dfb8',
              fontSize: '0.74rem',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            <Sparkles size={13} color="#d4a36a" />
            StayScape Luxury Collection
          </div>

          <div
            style={{
              position: 'absolute',
              left: '28px',
              right: '28px',
              bottom: '24px',
              color: '#fffdf9',
            }}
          >
            <div
              style={{
                fontSize: '0.78rem',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#e5be8a',
                fontWeight: 600,
                marginBottom: '6px',
              }}
            >
              {(hotel.vibe || 'Signature Stay').toUpperCase()}
              {hotel.category ? ` • ${String(hotel.category).toUpperCase()}` : ''}
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: 'clamp(1.9rem, 4vw, 2.85rem)',
                lineHeight: 1.12,
                fontWeight: 700,
                textShadow: '0 4px 20px rgba(0,0,0,0.45)',
              }}
            >
              {hotel.title}
            </h1>
          </div>
        </div>

        {/* Main Content + Luxury Tariff Card */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '26px',
            marginTop: '28px',
            alignItems: 'start',
          }}
        >
          {/* Left / Main Story & Highlights */}
          <div style={{ gridColumn: 'span 2' }}>
            <div
              style={{
                padding: '28px',
                borderRadius: '22px',
                background: '#fffdf9',
                border: '1px solid rgba(180, 130, 58, 0.24)',
                boxShadow: '0 14px 34px -16px rgba(24, 21, 18, 0.12)',
              }}
            >
              <p
                style={{
                  margin: '0 0 18px',
                  fontSize: '1.08rem',
                  lineHeight: 1.65,
                  color: '#2c231a',
                  fontWeight: 500,
                }}
              >
                {hotel.description}
              </p>

              {locationLine && (
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '12px',
                    padding: '14px 16px',
                    borderRadius: '14px',
                    background: '#faf4e8',
                    border: '1px solid rgba(180, 130, 58, 0.22)',
                    marginBottom: '20px',
                  }}
                >
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      color: '#463522',
                      fontSize: '0.92rem',
                      fontWeight: 500,
                    }}
                  >
                    <MapPin size={17} color="#9c6f32" />
                    {locationLine}
                  </span>

                  {mapUrl && (
                    <a
                      href={mapUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: '#8a5d22',
                        fontWeight: 600,
                        fontSize: '0.86rem',
                        textDecoration: 'none',
                      }}
                    >
                      Open in Maps
                      <ExternalLink size={14} />
                    </a>
                  )}
                </div>
              )}

              <h2
                style={{
                  margin: '0 0 10px',
                  fontSize: '1.25rem',
                  color: '#1f1a15',
                }}
              >
                About This Residence
              </h2>
              <p
                style={{
                  margin: 0,
                  lineHeight: 1.75,
                  color: '#4c3e2f',
                  fontSize: '0.97rem',
                }}
              >
                {hotel.about ||
                  hotel.description ||
                  'Designed for guests seeking serene elegance, bespoke service, and unforgettable coastal or cultural moments.'}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '22px',
                  marginTop: '22px',
                  paddingTop: '18px',
                  borderTop: '1px solid rgba(180, 130, 58, 0.18)',
                  fontSize: '0.9rem',
                  color: '#3a2d1f',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <Clock size={16} color="#9c6f32" />
                  Check-in: <strong>{hotel.checkIn || '2:00 PM'}</strong>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <Clock size={16} color="#9c6f32" />
                  Check-out: <strong>{hotel.checkOut || '11:00 AM'}</strong>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
                  <ShieldCheck size={16} color="#9c6f32" />
                  Verified StayScape Property
                </span>
              </div>
            </div>

            {/* Facilities & Dining Cards */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
                gap: '22px',
                marginTop: '22px',
              }}
            >
              <section
                style={{
                  padding: '24px',
                  borderRadius: '20px',
                  background: '#fffdf9',
                  border: '1px solid rgba(180, 130, 58, 0.24)',
                  boxShadow: '0 12px 30px -16px rgba(24, 21, 18, 0.12)',
                }}
              >
                <h3 style={{ margin: '0 0 14px', fontSize: '1.1rem', color: '#1f1a15' }}>
                  Signature Facilities
                </h3>
                {facilities.length === 0 ? (
                  <p style={{ margin: 0, color: '#6b5944', fontSize: '0.9rem' }}>
                    Complimentary high-speed Wi-Fi, concierge assistance, and curated guest care.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                    {facilities.map((item, idx) => (
                      <span
                        key={idx}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '7px 13px',
                          borderRadius: '999px',
                          background: '#f7efe1',
                          border: '1px solid rgba(156, 111, 50, 0.28)',
                          color: '#2c2218',
                          fontSize: '0.84rem',
                          fontWeight: 500,
                        }}
                      >
                        <CheckCircle2 size={14} color="#9c6f32" />
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </section>

              <section
                style={{
                  padding: '24px',
                  borderRadius: '20px',
                  background: '#fffdf9',
                  border: '1px solid rgba(180, 130, 58, 0.24)',
                  boxShadow: '0 12px 30px -16px rgba(24, 21, 18, 0.12)',
                }}
              >
                <h3 style={{ margin: '0 0 14px', fontSize: '1.1rem', color: '#1f1a15' }}>
                  Food &amp; Dining
                </h3>
                {dining.length === 0 ? (
                  <p style={{ margin: 0, color: '#6b5944', fontSize: '0.9rem' }}>
                    In-house culinary offerings and room service available.
                  </p>
                ) : (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '9px' }}>
                    {dining.map((item, idx) => (
                      <span
                        key={idx}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '7px 13px',
                          borderRadius: '999px',
                          background: '#f7efe1',
                          border: '1px solid rgba(156, 111, 50, 0.28)',
                          color: '#2c2218',
                          fontSize: '0.84rem',
                          fontWeight: 500,
                        }}
                      >
                        <Utensils size={14} color="#9c6f32" />
                        {item}
                      </span>
                    ))}
                  </div>
                )}
              </section>
            </div>
          </div>

          {/* Right Luxury Tariff Sidebar */}
          <aside
            style={{
              padding: '26px',
              borderRadius: '22px',
              background: 'linear-gradient(165deg, #211b15 0%, #15110d 100%)',
              color: '#fffdf9',
              border: '1px solid rgba(212, 163, 106, 0.42)',
              boxShadow: '0 22px 48px -18px rgba(18, 14, 10, 0.42)',
            }}
          >
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#d4a36a',
              }}
            >
              NIGHTLY TARIFF
            </span>

            <div style={{ margin: '10px 0 6px', fontSize: '2.1rem', fontWeight: 700 }}>
              ₹{priceNum.toLocaleString('en-IN')}
              <span style={{ fontSize: '0.9rem', fontWeight: 400, color: '#d8c7ae' }}>
                {' '}
                / night
              </span>
            </div>

            <p style={{ margin: '0 0 20px', fontSize: '0.84rem', color: '#cbb99e', lineHeight: 1.55 }}>
              Taxes &amp; bespoke stay privileges applicable as per property policy.
            </p>

            {hotel.hostName && (
              <div
                style={{
                  padding: '14px',
                  borderRadius: '14px',
                  background: 'rgba(255, 255, 255, 0.05)',
                  border: '1px solid rgba(212, 163, 106, 0.22)',
                  marginBottom: '20px',
                  fontSize: '0.86rem',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '7px', color: '#f5dfb8' }}>
                  <UserCheck size={15} color="#d4a36a" />
                  <span>
                    Hosted by <strong>{hotel.hostName}</strong>
                  </span>
                </div>
                {hotel.hostPhone && (
                  <div style={{ marginTop: '6px', color: '#cbb99e', fontSize: '0.82rem' }}>
                    Contact: {hotel.hostPhone}
                  </div>
                )}
              </div>
            )}

            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                width: '100%',
                padding: '13px 18px',
                borderRadius: '999px',
                background: 'linear-gradient(135deg, #dfb078, #b68342)',
                color: '#19140f',
                fontWeight: 700,
                fontSize: '0.92rem',
                textDecoration: 'none',
              }}
            >
              Explore More Stays
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default HotelDetailsPage;