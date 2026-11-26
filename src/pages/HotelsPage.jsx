import { useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  Search,
  Plus,
  X,
  ArrowDown,
  Sparkles,
  Heart,
  SlidersHorizontal,
  MapPin,
  Compass,
  User,
  ConciergeBell,
  Utensils,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

import {
  addHotel,
  updateHotel,
  deleteHotel,
} from '../feature/hotelsSlice.js';

import HotelForm from '../components/HotelForm';
import HotelCard from '../components/HotelCard';
import Seo from '../components/Seo';

const MAX_PRICE_LIMIT = 12500;

const PRICE_PRESETS = [
  { label: 'All Prices', value: MAX_PRICE_LIMIT },
  { label: 'Up to ₹2,000', value: 2000 },
  { label: 'Up to ₹5,000', value: 5000 },
  { label: 'Up to ₹8,000', value: 8000 },
  { label: 'Up to ₹12,500', value: 12500 },
];

const REAL_HERO_PHOTOS = [
  '/sunset-pool.jpg',
  'https://images.pexels.com/photos/261102/pexels-photo-261102.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=1600',
  'https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1600',
];

const COLLECTION_VIBES = [
  { id: 'all', label: 'All Stays', keywords: [] },
  {
    id: 'hills',
    label: 'Hill Stations',
    keywords: [
      'ooty',
      'kodaikanal',
      'yercaud',
      'munnar',
      'wayanad',
      'coorg',
      'chikmagalur',
      'sakleshpur',
      'hill',
      'hills',
      'mountain',
      'misty',
      'valley',
    ],
  },
  {
    id: 'beaches',
    label: 'Beaches & Backwaters',
    keywords: [
      'kovalam',
      'mahabalipuram',
      'gokarna',
      'udupi',
      'mangaluru',
      'varkala',
      'alleppey',
      'kumarakom',
      'beach',
      'beaches',
      'ocean',
      'seaside',
      'backwater',
      'lake',
      'coastal',
    ],
  },
  {
    id: 'city',
    label: 'City Luxury',
    keywords: [
      'chennai',
      'bengaluru',
      'bangalore',
      'hyderabad',
      'kochi',
      'coimbatore',
      'suites',
      'grand',
      'palace',
      'business',
      'urban',
      'city',
    ],
  },
  {
    id: 'heritage',
    label: 'Heritage & Culture',
    keywords: [
      'madurai',
      'hampi',
      'mysuru',
      'mysore',
      'warangal',
      'fort',
      'charminar',
      'heritage',
      'royal',
      'courtyard',
    ],
  },
];

const HOTEL_FACILITY_FILTERS = [
  {
    id: 'pool',
    label: 'Pool & Water',
    keywords: ['pool', 'waterfront', 'coastal', 'kayak', 'boat'],
  },
  {
    id: 'spa',
    label: 'Spa & Wellness',
    keywords: ['spa', 'wellness', 'ayurvedic', 'fitness', 'yoga'],
  },
  {
    id: 'parking',
    label: 'Parking & Transfer',
    keywords: ['parking', 'valet', 'airport', 'transfer', 'cab', 'chauffeur'],
  },
  {
    id: 'lounge',
    label: 'Lounge & Deck',
    keywords: ['lounge', 'deck', 'bonfire', 'fireplace', 'courtyard', 'veranda'],
  },
  {
    id: 'work_concierge',
    label: '24/7 Concierge & Wi-Fi',
    keywords: ['concierge', 'wi-fi', 'wifi', 'work', 'front desk'],
  },
];

const FOOD_FACILITY_FILTERS = [
  {
    id: 'breakfast',
    label: 'Breakfast Buffet',
    keywords: ['breakfast', 'morning'],
  },
  {
    id: 'fine_dining',
    label: 'Fine Dining & Grill',
    keywords: ['dining', 'grill', 'hearth', 'seafood', 'thali', 'kitchen'],
  },
  {
    id: 'cafe_drinks',
    label: 'Cafe, Coffee & Bar',
    keywords: ['coffee', 'kaapi', 'tea', 'cafe', 'espresso', 'mocktail', 'bar'],
  },
  {
    id: 'in_room_dining',
    label: '24/7 In-Room Dining',
    keywords: ['in-room', 'in-suite', 'room service', '24-hour', '24/7'],
  },
  {
    id: 'veg_dietary',
    label: 'Veg & Dietary Options',
    keywords: ['vegan', 'vegetarian', 'sattvic', 'jain', 'dietary', 'spice'],
  },
];

const normalizeText = (value) => {
  if (Array.isArray(value)) {
    return value.map(normalizeText).join(' ').toLowerCase();
  }

  if (value && typeof value === 'object') {
    return Object.values(value).map(normalizeText).join(' ').toLowerCase();
  }

  return String(value ?? '').toLowerCase();
};

const matchesQuery = (sourceText, query) => {
  if (!query) return true;
  if (sourceText.includes(query)) return true;

  const compactSource = sourceText.replace(/\s+/g, '');
  const compactQuery = query.replace(/\s+/g, '');
  return compactSource.includes(compactQuery);
};

const parsePrice = (value) => {
  if (typeof value === 'number') {
    return Number.isFinite(value) ? value : 0;
  }
  const cleaned = String(value ?? '').replace(/[^0-9.]/g, '');
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) ? parsed : 0;
};

const getHotelCombinedText = (hotel, hotelSearchText, fields) => {
  const explicit = normalizeText(fields.map((f) => hotel?.[f]));
  return `${hotelSearchText} ${explicit}`.trim();
};

function HotelsPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const exploreSectionRef = useRef(null);
  const searchInputRef = useRef(null);

  const hotels = useSelector((state) => state.hotels?.hotels ?? []);
  const favorites = useSelector((state) => state.hotels?.favorites ?? []);
  const currentUser = useSelector((state) => state.users?.currentUser ?? null);

  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [selectedVibe, setSelectedVibe] = useState('all');
  const [selectedHotelFacilities, setSelectedHotelFacilities] = useState([]);
  const [selectedFoodFacilities, setSelectedFoodFacilities] = useState([]);
  const [photoIndex, setPhotoIndex] = useState(0);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(MAX_PRICE_LIMIT);

  const [showForm, setShowForm] = useState(false);
  const [editingHotel, setEditingHotel] = useState(null);
  const [page, setPage] = useState(1);

  const pageSize = 6;

  useEffect(() => {
    if (currentUser?.preferredVibe) {
      const validVibe = COLLECTION_VIBES.some(
        (v) => v.id === currentUser.preferredVibe
      );
      if (validVibe) {
        setSelectedVibe(currentUser.preferredVibe);
      }
    }
  }, [currentUser?.id, currentUser?.preferredVibe]);

  const activeVibeObj = useMemo(
    () =>
      COLLECTION_VIBES.find((v) => v.id === selectedVibe) ??
      COLLECTION_VIBES[0],
    [selectedVibe]
  );

  const filteredHotels = useMemo(() => {
    if (!Array.isArray(hotels)) return [];

    const searchText = search.trim().toLowerCase();
    const locationText = location.trim().toLowerCase();
    const effectiveMin = Math.max(0, Number(minPrice) || 0);
    const effectiveMax = Math.min(
      MAX_PRICE_LIMIT,
      Math.max(effectiveMin, Number(maxPrice) || MAX_PRICE_LIMIT)
    );

    return hotels.filter((hotel) => {
      const hotelSearchText = normalizeText([
        hotel.title,
        hotel.description,
        hotel.vibe,
        hotel.category,
        hotel.state,
        hotel.city,
        hotel.address,
        hotel.location,
      ]);

      const hotelLocation = normalizeText([
        hotel.state,
        hotel.city,
        hotel.address,
        hotel.location,
      ]);

      const price = parsePrice(hotel.price);

      const matchesSearch = matchesQuery(hotelSearchText, searchText);
      const matchesLocation = matchesQuery(hotelLocation, locationText);
      const matchesPrice = price >= effectiveMin && price <= effectiveMax;

      const directVibeMatch =
        String(hotel.vibe ?? '').toLowerCase() === activeVibeObj.id.toLowerCase();
      const keywordVibeMatch = activeVibeObj.keywords.some((kw) =>
        hotelSearchText.includes(kw)
      );

      const matchesVibe =
        activeVibeObj.id === 'all' || directVibeMatch || keywordVibeMatch;

      const facilityText = getHotelCombinedText(hotel, hotelSearchText, [
        'facilities',
        'amenities',
      ]);

      const matchesHotelFacilities =
        selectedHotelFacilities.length === 0 ||
        selectedHotelFacilities.every((filterId) => {
          const opt = HOTEL_FACILITY_FILTERS.find((f) => f.id === filterId);
          if (!opt) return true;
          return opt.keywords.some((kw) => facilityText.includes(kw));
        });

      const foodText = getHotelCombinedText(hotel, hotelSearchText, [
        'foodFacilities',
        'food',
        'dining',
      ]);

      const matchesFoodFacilities =
        selectedFoodFacilities.length === 0 ||
        selectedFoodFacilities.every((filterId) => {
          const opt = FOOD_FACILITY_FILTERS.find((f) => f.id === filterId);
          if (!opt) return true;
          return opt.keywords.some((kw) => foodText.includes(kw));
        });

      return (
        matchesSearch &&
        matchesLocation &&
        matchesPrice &&
        matchesVibe &&
        matchesHotelFacilities &&
        matchesFoodFacilities
      );
    });
  }, [
    hotels,
    search,
    location,
    activeVibeObj,
    minPrice,
    maxPrice,
    selectedHotelFacilities,
    selectedFoodFacilities,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredHotels.length / pageSize));
  const safePage = Math.min(page, totalPages);

  const visibleHotels = filteredHotels.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  );

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  const handleExploreClick = (event) => {
    event.preventDefault();
    exploreSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      searchInputRef.current?.focus({ preventScroll: true });
    }, 500);
  };

  const handleSelectVibe = (vibeId) => {
    setSelectedVibe(vibeId);
    setPage(1);
  };

  const handleSetMaxPrice = (nextVal) => {
    const raw = Number(nextVal);
    if (Number.isNaN(raw)) return;
    const clamped = Math.min(MAX_PRICE_LIMIT, Math.max(0, raw));
    setMaxPrice(clamped);
    if (minPrice > clamped) {
      setMinPrice(0);
    }
    setPage(1);
  };

  const toggleHotelFacilityFilter = (id) => {
    setSelectedHotelFacilities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setPage(1);
  };

  const toggleFoodFacilityFilter = (id) => {
    setSelectedFoodFacilities((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
    setPage(1);
  };

  const handleSubmit = (hotelData) => {
    if (editingHotel) {
      dispatch(
        updateHotel({
          ...hotelData,
          id: editingHotel.id,
        })
      );
    } else {
      dispatch(addHotel(hotelData));
    }

    setShowForm(false);
    setEditingHotel(null);
    setPage(1);
  };

  const handleEdit = (hotel) => {
    setEditingHotel(hotel);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this hotel?'
    );

    if (confirmed) {
      dispatch(deleteHotel(id));
      setPage(1);
    }
  };

  const resetFilters = () => {
    setSearch('');
    setLocation('');
    setSelectedVibe('all');
    setSelectedHotelFacilities([]);
    setSelectedFoodFacilities([]);
    setMinPrice(0);
    setMaxPrice(MAX_PRICE_LIMIT);
    setPage(1);
  };

  const openAddHotelForm = () => {
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setEditingHotel(null);
    setShowForm(true);
  };

  const currentHeroPhoto = REAL_HERO_PHOTOS[photoIndex] ?? '';

  return (
    <main className="stayscape-home">
      <Seo
        title="Find Your Perfect Stay"
        description="Explore hotels, compare prices and discover your perfect stay."
      />

      <section
        className="hero"
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundColor: '#161310',
        }}
      >
        {currentHeroPhoto && (
          <img
            src={currentHeroPhoto}
            alt="Luxury resort getaway view"
            onError={() => {
              if (photoIndex < REAL_HERO_PHOTOS.length - 1) {
                setPhotoIndex((prev) => prev + 1);
              } else {
                setPhotoIndex(REAL_HERO_PHOTOS.length);
              }
            }}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />
        )}

        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 1,
            background:
              'linear-gradient(180deg, rgba(14, 12, 10, 0.56) 0%, rgba(14, 12, 10, 0.44) 50%, rgba(14, 12, 10, 0.72) 100%)',
          }}
        />

        <nav className="navbar" style={{ position: 'relative', zIndex: 2 }}>
          <Link to="/" className="brand">
            StayScape<span>.</span>
          </Link>

          <div
            className="nav-right"
            style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
          >
            <span className="nav-label">HOTEL COLLECTION</span>

            <Link to="/wishlist" className="nav-wishlist">
              <Heart size={17} />
              <span>Wishlist</span>
              <span className="wishlist-count">{favorites.length}</span>
            </Link>

            <Link
              to="/login"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 15px',
                borderRadius: '999px',
                border: '1px solid rgba(212, 163, 106, 0.55)',
                background: 'rgba(22, 18, 14, 0.72)',
                color: '#f5dfb8',
                textDecoration: 'none',
                fontSize: '0.84rem',
                fontWeight: 600,
              }}
            >
              <User size={15} />
              <span>{currentUser ? currentUser.fullName : 'Sign In'}</span>
            </Link>
          </div>
        </nav>

        <div className="hero-decoration hero-decoration-one" />
        <div className="hero-decoration hero-decoration-two" />

        <div className="hero-content" style={{ position: 'relative', zIndex: 2 }}>
          <span className="eyebrow hero-eyebrow">
            <Sparkles size={15} />
            YOUR NEXT GETAWAY STARTS HERE
          </span>

          <h1>
            Find a stay worth
            <br />
            <span>remembering.</span>
          </h1>

          <p>
            Explore beautiful stays. Discover comfort.
            <br className="desktop-break" />
            Make memories that last forever.
          </p>

          <a
            href="#explore-stays"
            className="hero-cta"
            onClick={handleExploreClick}
          >
            Explore Collection
            <ArrowDown size={17} />
          </a>
        </div>

        <div
          className="hero-bottom-label"
          style={{ position: 'relative', zIndex: 2 }}
        >
          <span>01 / DISCOVER YOUR STAY</span>
          <span>STAYSCAPE — EST. FOR COMFORT</span>
        </div>
      </section>

      <section
        className="hotel-section"
        id="explore-stays"
        ref={exploreSectionRef}
        style={{
          background: 'linear-gradient(180deg, #faf6ef 0%, #f3ece0 100%)',
        }}
      >
        <div className="section-heading">
          <div>
            <span className="eyebrow">CURATED FOR YOU</span>
            <h2>Explore stays</h2>
            <p>Find the right place for your next journey.</p>
          </div>

          <button
            className="add-hotel-btn"
            type="button"
            onClick={openAddHotelForm}
          >
            <Plus size={18} />
            Add Hotel
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '14px',
            marginBottom: '26px',
            padding: '18px 24px',
            borderRadius: '22px',
            background:
              'linear-gradient(135deg, rgba(252, 249, 242, 0.96), rgba(245, 237, 222, 0.9))',
            border: '1px solid rgba(196, 154, 92, 0.35)',
            boxShadow: '0 12px 30px -12px rgba(24, 21, 18, 0.12)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '7px',
                fontSize: '0.78rem',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#8a6228',
                marginRight: '6px',
              }}
            >
              <Compass size={16} color="#b4823a" />
              Curated Vibes
            </span>

            {COLLECTION_VIBES.map((vibe) => {
              const isActive = selectedVibe === vibe.id;
              return (
                <button
                  key={vibe.id}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => handleSelectVibe(vibe.id)}
                  style={{
                    padding: '8px 16px',
                    borderRadius: '999px',
                    border: isActive
                      ? '1px solid #c89d6c'
                      : '1px solid rgba(138, 98, 40, 0.22)',
                    background: isActive
                      ? 'linear-gradient(135deg, #1f1a15, #342a20)'
                      : 'rgba(255, 255, 255, 0.85)',
                    color: isActive ? '#f5dfb8' : '#262019',
                    fontSize: '0.84rem',
                    fontWeight: isActive ? 600 : 500,
                    letterSpacing: '0.02em',
                    cursor: 'pointer',
                    boxShadow: isActive
                      ? '0 6px 16px -4px rgba(31, 26, 21, 0.35)'
                      : '0 2px 6px rgba(24, 21, 18, 0.04)',
                    transition: 'all 0.22s ease',
                  }}
                >
                  {vibe.label}
                </button>
              );
            })}
          </div>

          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 600,
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
              color: '#6e583b',
            }}
          >
            {filteredHotels.length}{' '}
            {filteredHotels.length === 1 ? 'Stay' : 'Stays'}
          </span>
        </div>

        <div className="advanced-filter-panel">
          <div className="advanced-filter-title">
            <div>
              <SlidersHorizontal size={20} />
              <h3>Find your perfect stay</h3>
            </div>

            <button
              type="button"
              className="clear-all-filters"
              onClick={resetFilters}
            >
              <X size={15} />
              Clear all filters
            </button>
          </div>

          <div
            className="advanced-filter-grid"
            style={{
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            }}
          >
            <div className="advanced-filter-field">
              <label>
                <Search size={16} />
                Search hotel
              </label>

              <input
                ref={searchInputRef}
                type="text"
                placeholder="Search by hotel name..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
              />
            </div>

            <div className="advanced-filter-field">
              <label>
                <MapPin size={16} />
                Location
              </label>

              <input
                type="text"
                placeholder="Enter city, state or address..."
                value={location}
                onChange={(event) => {
                  setLocation(event.target.value);
                  setPage(1);
                }}
              />
            </div>
          </div>

          <div
            style={{
              marginTop: '18px',
              paddingTop: '16px',
              borderTop: '1px solid rgba(138, 98, 40, 0.16)',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '16px',
            }}
          >
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#5a4326',
                  marginBottom: '10px',
                }}
              >
                <ConciergeBell size={15} color="#9c6f32" />
                <span>Must-Have Hotel Facilities</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {HOTEL_FACILITY_FILTERS.map((opt) => {
                  const active = selectedHotelFacilities.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleHotelFacilityFilter(opt.id)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '999px',
                        border: active
                          ? '1px solid #9c6f32'
                          : '1px solid rgba(138, 98, 40, 0.25)',
                        background: active ? '#261e16' : '#ffffff',
                        color: active ? '#f5dfb8' : '#2d241b',
                        fontSize: '0.8rem',
                        fontWeight: active ? 600 : 500,
                        cursor: 'pointer',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '0.82rem',
                  fontWeight: 700,
                  color: '#5a4326',
                  marginBottom: '10px',
                }}
              >
                <Utensils size={15} color="#9c6f32" />
                <span>Must-Have Food & Dining</span>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {FOOD_FACILITY_FILTERS.map((opt) => {
                  const active = selectedFoodFacilities.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleFoodFacilityFilter(opt.id)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: '999px',
                        border: active
                          ? '1px solid #9c6f32'
                          : '1px solid rgba(138, 98, 40, 0.25)',
                        background: active ? '#261e16' : '#ffffff',
                        color: active ? '#f5dfb8' : '#2d241b',
                        fontSize: '0.8rem',
                        fontWeight: active ? 600 : 500,
                        cursor: 'pointer',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* EXACT BUDGET / PRICE RANGE FILTER */}
          <div className="advanced-price-filter">
            <div className="advanced-filter-subtitle">
              <h4>Max budget per night</h4>

              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span>₹</span>
                <input
                  type="number"
                  min="0"
                  max={MAX_PRICE_LIMIT}
                  step="100"
                  value={maxPrice}
                  onChange={(event) => handleSetMaxPrice(event.target.value)}
                  aria-label="Maximum budget in INR"
                  style={{
                    width: '105px',
                    padding: '6px 10px',
                    borderRadius: '10px',
                    border: '1px solid rgba(138, 98, 40, 0.35)',
                    background: '#ffffff',
                    color: '#1f1a15',
                    fontWeight: 700,
                    fontSize: '0.9rem',
                  }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
              {PRICE_PRESETS.map((preset) => {
                const isSelected = maxPrice === preset.value && minPrice === 0;
                return (
                  <button
                    key={preset.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setMinPrice(0);
                      handleSetMaxPrice(preset.value);
                    }}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '999px',
                      border: isSelected
                        ? '1px solid #9c6f32'
                        : '1px solid rgba(138, 98, 40, 0.25)',
                      background: isSelected ? '#261e16' : '#ffffff',
                      color: isSelected ? '#f5dfb8' : '#2d241b',
                      fontSize: '0.78rem',
                      fontWeight: isSelected ? 600 : 500,
                      cursor: 'pointer',
                    }}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>

            <div className="advanced-range-inputs">
              <input
                type="range"
                min="0"
                max={MAX_PRICE_LIMIT}
                step="100"
                value={maxPrice}
                onChange={(event) => handleSetMaxPrice(event.target.value)}
                aria-label="Maximum price range slider"
              />
            </div>

            <div className="advanced-range-labels">
              <span>Min: ₹{minPrice.toLocaleString('en-IN')}</span>
              <span>
                Showing stays up to ₹{maxPrice.toLocaleString('en-IN')} / night
              </span>
            </div>
          </div>

          <div className="filter-result-note">
            <span>
              {filteredHotels.length} matching stays found
              {selectedVibe !== 'all' ? ` in ${activeVibeObj.label}` : ''}
              {maxPrice < MAX_PRICE_LIMIT
                ? ` within ₹${maxPrice.toLocaleString('en-IN')}`
                : ''}
            </span>
          </div>
        </div>

        {showForm && (
          <div className="form-overlay">
            <div className="form-modal">
              <button
                type="button"
                className="modal-close"
                onClick={() => {
                  setShowForm(false);
                  setEditingHotel(null);
                }}
                aria-label="Close form"
              >
                <X />
              </button>

              <HotelForm
                initialData={editingHotel}
                onSubmit={handleSubmit}
                onCancel={() => {
                  setShowForm(false);
                  setEditingHotel(null);
                }}
              />
            </div>
          </div>
        )}

        <div className="results-heading">
          <div>
            <h3>
              {selectedVibe !== 'all'
                ? activeVibeObj.label
                : 'Available hotels'}
            </h3>
            <span>{filteredHotels.length} stays found</span>
          </div>
        </div>

        {visibleHotels.length > 0 ? (
          <div className="hotel-grid">
            {visibleHotels.map((hotel) => (
              <HotelCard
                key={hotel.id}
                hotel={hotel}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <h3>No hotels found</h3>
            <p>
              No stays found within ₹{maxPrice.toLocaleString('en-IN')}. Try increasing your budget or clearing filters.
            </p>

            <button type="button" onClick={resetFilters}>
              Clear all filters
            </button>
          </div>
        )}

        {filteredHotels.length > pageSize && (
          <div className="pagination">
            <button
              type="button"
              disabled={safePage === 1}
              onClick={() => setPage((previous) => previous - 1)}
            >
              Previous
            </button>

            <span>
              Page {safePage} of {totalPages}
            </span>

            <button
              type="button"
              disabled={safePage === totalPages}
              onClick={() => setPage((previous) => previous + 1)}
            >
              Next
            </button>
          </div>
        )}
      </section>
    </main>
  );
}

export default HotelsPage;