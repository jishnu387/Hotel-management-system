import { createSlice } from '@reduxjs/toolkit';

// Existing 8 hotels with varied, realistic amenities and food facilities
const sampleHotels = [
  {
    id: 1,
    title: 'The Leela Palace',
    description: 'Experience royal luxury, beautiful architecture and premium hospitality.',
    price: 12500,
    latitude: 13.0067,
    longitude: 80.2206,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000',
    state: 'Tamil Nadu',
    city: 'Chennai',
    address: 'Adyar, Chennai, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Lunch', 'Dinner', 'Restaurant', 'Room Service', 'Vegetarian Food', 'Non-Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Gym', 'Spa', 'Air Conditioning', 'Free Parking', '24/7 Reception', 'Laundry'],
  },
  {
    id: 2,
    title: 'Taj Coromandel',
    description: 'A luxurious city retreat with elegant rooms and world-class dining.',
    price: 9500,
    latitude: 13.0569,
    longitude: 80.2511,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1000',
    state: 'Tamil Nadu',
    city: 'Chennai',
    address: 'Nungambakkam, Chennai, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Lunch', 'Dinner', 'Restaurant', 'Room Service', 'Non-Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Gym', 'Air Conditioning', 'Free Parking', '24/7 Reception', 'Laundry'],
  },
  {
    id: 3,
    title: 'ITC Grand Chola',
    description: 'Discover grand architecture and unforgettable luxury experiences.',
    price: 11000,
    latitude: 13.0108,
    longitude: 80.2206,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000',
    state: 'Tamil Nadu',
    city: 'Chennai',
    address: 'Guindy, Chennai, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Lunch', 'Dinner', 'Restaurant', 'Vegetarian Food', 'Non-Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Gym', 'Spa', 'Air Conditioning', '24/7 Reception', 'Laundry'],
  },
  {
    id: 4,
    title: 'Radisson Blu Chennai',
    description: 'Enjoy modern comfort, spacious rooms and premium amenities.',
    price: 6500,
    latitude: 12.9802,
    longitude: 80.1642,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=1000',
    state: 'Tamil Nadu',
    city: 'Chennai',
    address: 'Airport Road, Chennai, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Dinner', 'Restaurant', 'Room Service', 'Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Gym', 'Air Conditioning', 'Free Parking', '24/7 Reception'],
  },
  {
    id: 5,
    title: 'The Park Chennai',
    description: 'A stylish boutique hotel offering a vibrant city experience.',
    price: 5500,
    latitude: 13.0569,
    longitude: 80.2496,
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1000',
    state: 'Tamil Nadu',
    city: 'Chennai',
    address: 'Anna Salai, Chennai, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Lunch', 'Restaurant', 'Room Service', 'Non-Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Air Conditioning', '24/7 Reception', 'Laundry'],
  },
  {
    id: 6,
    title: 'Grand Chennai by GRT',
    description: 'Relax in sophisticated rooms with excellent hospitality.',
    price: 7000,
    latitude: 13.0418,
    longitude: 80.2462,
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1000',
    state: 'Tamil Nadu',
    city: 'Chennai',
    address: 'T. Nagar, Chennai, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Lunch', 'Dinner', 'Restaurant', 'Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Gym', 'Spa', 'Air Conditioning', 'Free Parking', '24/7 Reception'],
  },
  {
    id: 7,
    title: 'Trident Chennai',
    description: 'A peaceful luxury stay with beautiful gardens and comfort.',
    price: 8000,
    latitude: 12.9815,
    longitude: 80.1850,
    image: 'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1000',
    state: 'Tamil Nadu',
    city: 'Chennai',
    address: 'GST Road, Chennai, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Dinner', 'Room Service', 'Vegetarian Food', 'Non-Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Gym', 'Air Conditioning', 'Free Parking', 'Laundry'],
  },
  {
    id: 8,
    title: 'Taj Fisherman’s Cove',
    description: 'A scenic seaside escape with relaxing views and premium service.',
    price: 10500,
    latitude: 12.8048,
    longitude: 80.2502,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000',
    state: 'Tamil Nadu',
    city: 'Kovalam',
    address: 'Covelong Beach, Kovalam, Tamil Nadu',
    foodFacilities: ['Breakfast', 'Lunch', 'Dinner', 'Restaurant', 'Non-Vegetarian Food'],
    amenities: ['Free Wi-Fi', 'Swimming Pool', 'Spa', 'Air Conditioning', 'Free Parking', '24/7 Reception'],
  },
];

// Demo hotel data: 10 hotels per state
const demoHotelData = [
  // TAMIL NADU - 10
  ['The Nilgiri Grand Retreat', 'Tamil Nadu', 'Ooty', 'Fern Hill Road, Ooty', 6500, 11.4064, 76.6932, 'photo-1566073771259-6a8506099945'],
  ['Misty Mountain Stay', 'Tamil Nadu', 'Ooty', 'Coonoor Road, Ooty', 4800, 11.4102, 76.6950, 'photo-1542314831-068cd1dbfeeb'],
  ['Kodaikanal Lake View Resort', 'Tamil Nadu', 'Kodaikanal', 'Lake Road, Kodaikanal', 5200, 10.2381, 77.4892, 'photo-1571896349842-33c89424de2d'],
  ['Pine Valley Escape', 'Tamil Nadu', 'Kodaikanal', 'Pambar Road, Kodaikanal', 4300, 10.2300, 77.4800, 'photo-1564501049412-61c2a3083791'],
  ['Marina Bay Residency', 'Tamil Nadu', 'Chennai', 'ECR Road, Chennai', 5800, 12.9200, 80.2500, 'photo-1582719508461-905c673771fd'],
  ['Coimbatore Heritage Suites', 'Tamil Nadu', 'Coimbatore', 'Race Course, Coimbatore', 4500, 11.0000, 76.9667, 'photo-1590490360182-c33d57733427'],
  ['Madurai Royal Courtyard', 'Tamil Nadu', 'Madurai', 'KK Nagar, Madurai', 3900, 9.9252, 78.1198, 'photo-1578683010236-d716f9a3f461'],
  ['Yercaud Hilltop Haven', 'Tamil Nadu', 'Yercaud', 'Lake Road, Yercaud', 3600, 11.7753, 78.2090, 'photo-1566073771259-6a8506099945'],
  ['Mahabalipuram Ocean Stay', 'Tamil Nadu', 'Mahabalipuram', 'East Coast Road, Mahabalipuram', 6200, 12.6269, 80.1927, 'photo-1542314831-068cd1dbfeeb'],
  ['Tiruchirappalli Comfort Inn', 'Tamil Nadu', 'Tiruchirappalli', 'Cantonment, Tiruchirappalli', 3200, 10.7905, 78.7047, 'photo-1571896349842-33c89424de2d'],

  // KERALA - 10
  ['Munnar Misty Meadows', 'Kerala', 'Munnar', 'Chithirapuram, Munnar', 5900, 10.0889, 77.0595, 'photo-1564501049412-61c2a3083791'],
  ['Tea Garden Valley Resort', 'Kerala', 'Munnar', 'Pallivasal, Munnar', 4700, 10.1050, 77.0600, 'photo-1582719508461-905c673771fd'],
  ['Fort Kochi Heritage House', 'Kerala', 'Kochi', 'Fort Kochi, Kochi', 4200, 9.9658, 76.2421, 'photo-1590490360182-c33d57733427'],
  ['Marine Drive Grand Stay', 'Kerala', 'Kochi', 'Marine Drive, Kochi', 5600, 9.9816, 76.2760, 'photo-1578683010236-d716f9a3f461'],
  ['Alleppey Backwater Retreat', 'Kerala', 'Alappuzha', 'Finishing Point, Alappuzha', 6800, 9.4981, 76.3388, 'photo-1566073771259-6a8506099945'],
  ['Wayanad Forest Escape', 'Kerala', 'Wayanad', 'Kalpetta, Wayanad', 5100, 11.6100, 76.0830, 'photo-1542314831-068cd1dbfeeb'],
  ['Kovalam Beachside Resort', 'Kerala', 'Kovalam', 'Lighthouse Beach, Kovalam', 7200, 8.4004, 76.9787, 'photo-1571896349842-33c89424de2d'],
  ['Thekkady Nature Residency', 'Kerala', 'Thekkady', 'Kumily Road, Thekkady', 4600, 9.6031, 77.1610, 'photo-1564501049412-61c2a3083791'],
  ['Varkala Cliff View Stay', 'Kerala', 'Varkala', 'North Cliff, Varkala', 4900, 8.7379, 76.7163, 'photo-1582719508461-905c673771fd'],
  ['Kumarakom Lake Palace', 'Kerala', 'Kumarakom', 'Kumarakom Lake Road', 7500, 9.6175, 76.4300, 'photo-1590490360182-c33d57733427'],

  // KARNATAKA - 10
  ['Bengaluru Garden Suites', 'Karnataka', 'Bengaluru', 'MG Road, Bengaluru', 6200, 12.9716, 77.5946, 'photo-1578683010236-d716f9a3f461'],
  ['Mysuru Palace View Hotel', 'Karnataka', 'Mysuru', 'Agrahara, Mysuru', 4300, 12.2958, 76.6394, 'photo-1566073771259-6a8506099945'],
  ['Coorg Coffee Estate Resort', 'Karnataka', 'Coorg', 'Madikeri, Coorg', 6800, 12.4244, 75.7382, 'photo-1542314831-068cd1dbfeeb'],
  ['Chikmagalur Hills Retreat', 'Karnataka', 'Chikmagalur', 'Mullayanagiri Road, Chikmagalur', 5400, 13.3161, 75.7720, 'photo-1571896349842-33c89424de2d'],
  ['Hampi Heritage Residency', 'Karnataka', 'Hampi', 'Hampi Bazaar Road', 3900, 15.3350, 76.4600, 'photo-1564501049412-61c2a3083791'],
  ['Gokarna Beach Escape', 'Karnataka', 'Gokarna', 'Om Beach Road, Gokarna', 4700, 14.5479, 74.3188, 'photo-1582719508461-905c673771fd'],
  ['Udupi Coastal Comfort', 'Karnataka', 'Udupi', 'Malpe Road, Udupi', 3500, 13.3409, 74.7421, 'photo-1590490360182-c33d57733427'],
  ['Mangaluru Seaside Suites', 'Karnataka', 'Mangaluru', 'Kankanady, Mangaluru', 4100, 12.9141, 74.8560, 'photo-1578683010236-d716f9a3f461'],
  ['Sakleshpur Green Valley', 'Karnataka', 'Sakleshpur', 'Bisle Road, Sakleshpur', 5200, 12.9416, 75.7840, 'photo-1566073771259-6a8506099945'],
  ['Kabini River View Resort', 'Karnataka', 'Kabini', 'Beechanahalli, Kabini', 7900, 11.9340, 76.3290, 'photo-1542314831-068cd1dbfeeb'],

  // TELANGANA - 10
  ['Hyderabad Pearl Grand', 'Telangana', 'Hyderabad', 'Banjara Hills, Hyderabad', 6500, 17.4126, 78.4482, 'photo-1571896349842-33c89424de2d'],
  ['Hitech City Business Suites', 'Telangana', 'Hyderabad', 'HITEC City, Hyderabad', 5900, 17.4435, 78.3772, 'photo-1564501049412-61c2a3083791'],
  ['Charminar Heritage Stay', 'Telangana', 'Hyderabad', 'Old City, Hyderabad', 3200, 17.3616, 78.4747, 'photo-1582719508461-905c673771fd'],
  ['Lake View Residency', 'Telangana', 'Hyderabad', 'Hussain Sagar, Hyderabad', 4800, 17.4239, 78.4738, 'photo-1590490360182-c33d57733427'],
  ['Warangal Fort Residency', 'Telangana', 'Warangal', 'Fort Road, Warangal', 3500, 17.9689, 79.5941, 'photo-1578683010236-d716f9a3f461'],
  ['Ramagundam Comfort Suites', 'Telangana', 'Ramagundam', 'Main Road, Ramagundam', 2900, 18.7550, 79.4740, 'photo-1566073771259-6a8506099945'],
  ['Nizamabad Grand Stay', 'Telangana', 'Nizamabad', 'Hyderabad Road, Nizamabad', 3100, 18.6725, 78.0941, 'photo-1542314831-068cd1dbfeeb'],
  ['Khammam Garden Retreat', 'Telangana', 'Khammam', 'Wyra Road, Khammam', 3300, 17.2473, 80.1514, 'photo-1571896349842-33c89424de2d'],
  ['Medak Heritage Residency', 'Telangana', 'Medak', 'Church Road, Medak', 3000, 18.0453, 78.2608, 'photo-1564501049412-61c2a3083791'],
  ['Nalgonda City Comfort', 'Telangana', 'Nalgonda', 'Clock Tower Road, Nalgonda', 2800, 17.0575, 79.2684, 'photo-1582719508461-905c673771fd'],
];

// Varied facility presets so each hotel has different available options
const foodPresets = [
  ['Breakfast', 'Lunch', 'Dinner', 'Restaurant', 'Vegetarian Food'],
  ['Breakfast', 'Dinner', 'Room Service', 'Vegetarian Food', 'Non-Vegetarian Food'],
  ['Breakfast', 'Restaurant', 'Vegetarian Food'],
  ['Lunch', 'Dinner', 'Restaurant', 'Room Service', 'Non-Vegetarian Food'],
  ['Breakfast', 'Lunch', 'Dinner', 'Room Service'],
];

const amenityPresets = [
  ['Free Wi-Fi', 'Swimming Pool', 'Free Parking', '24/7 Reception'],
  ['Free Wi-Fi', 'Air Conditioning', 'Gym', 'Laundry'],
  ['Free Wi-Fi', 'Swimming Pool', 'Spa', 'Air Conditioning', 'Free Parking'],
  ['Free Wi-Fi', 'Air Conditioning', 'Free Parking', '24/7 Reception', 'Laundry'],
  ['Free Wi-Fi', 'Gym', 'Air Conditioning', '24/7 Reception'],
];

// Convert demo records into hotel objects
const demoHotels = demoHotelData.map((hotel, index) => {
  const [
    title,
    state,
    city,
    address,
    price,
    latitude,
    longitude,
    imageId,
  ] = hotel;

  return {
    id: 101 + index,
    title,
    description: `Enjoy a comfortable stay at ${title}, with welcoming hospitality and convenient facilities in ${city}.`,
    state,
    city,
    address,
    price,
    latitude,
    longitude,
    image: `https://images.unsplash.com/${imageId}?w=1000`,
    images: [`https://images.unsplash.com/${imageId}?w=1000`],
    foodFacilities: foodPresets[index % foodPresets.length],
    amenities: amenityPresets[index % amenityPresets.length],
  };
});

// Add missing location or varied facility information to older saved hotels
const enrichOldHotels = (hotels) => {
  return hotels.map((hotel, index) => {
    const original = sampleHotels.find((item) => item.id === hotel.id);

    if (!original) {
      return {
        ...hotel,
        foodFacilities:
          hotel.foodFacilities?.length > 2
            ? hotel.foodFacilities
            : foodPresets[index % foodPresets.length],
        amenities:
          hotel.amenities?.length > 3
            ? hotel.amenities
            : amenityPresets[index % amenityPresets.length],
      };
    }

    return {
      ...original,
      ...hotel,
      state: hotel.state || original.state,
      city: hotel.city || original.city,
      address: hotel.address || original.address,
      foodFacilities: hotel.foodFacilities || original.foodFacilities,
      amenities: hotel.amenities || original.amenities,
    };
  });
};

// Load hotels and add demo hotels only once
const getSavedHotels = () => {
  try {
    const saved = localStorage.getItem('stayscape_hotels');
    const demoSeeded = localStorage.getItem('stayscape_demo_seeded');

    if (saved !== null) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        let hotels = enrichOldHotels(parsed);

        if (demoSeeded !== 'true') {
          const existingIds = new Set(hotels.map((hotel) => hotel.id));
          const newDemoHotels = demoHotels.filter(
            (hotel) => !existingIds.has(hotel.id)
          );

          hotels = [...hotels, ...newDemoHotels];

          localStorage.setItem('stayscape_hotels', JSON.stringify(hotels));
          localStorage.setItem('stayscape_demo_seeded', 'true');
        }

        return hotels;
      }
    }
  } catch (error) {
    console.error('Error loading hotels:', error);
  }

  const initialHotels = [...sampleHotels, ...demoHotels];

  try {
    localStorage.setItem('stayscape_hotels', JSON.stringify(initialHotels));
    localStorage.setItem('stayscape_demo_seeded', 'true');
  } catch (error) {
    console.error('Error saving initial hotels:', error);
  }

  return initialHotels;
};

// Load wishlist
const getSavedFavorites = () => {
  try {
    const saved = localStorage.getItem('stayscape_favorites');

    if (saved) {
      const parsed = JSON.parse(saved);

      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Error loading wishlist:', error);
  }

  return [];
};

// Save hotels
const saveHotels = (hotels) => {
  try {
    localStorage.setItem('stayscape_hotels', JSON.stringify(hotels));
  } catch (error) {
    console.error('Error saving hotels:', error);
  }
};

// Save wishlist
const saveFavorites = (favorites) => {
  try {
    localStorage.setItem('stayscape_favorites', JSON.stringify(favorites));
  } catch (error) {
    console.error('Error saving wishlist:', error);
  }
};

const hotelsSlice = createSlice({
  name: 'hotels',

  initialState: {
    hotels: getSavedHotels(),
    favorites: getSavedFavorites(),
  },

  reducers: {
    addHotel: (state, action) => {
      state.hotels.push({
        ...action.payload,
        id: Date.now(),
      });

      saveHotels(state.hotels);
    },

    deleteHotel: (state, action) => {
      state.hotels = state.hotels.filter(
        (hotel) => hotel.id !== action.payload
      );

      state.favorites = state.favorites.filter(
        (id) => id !== action.payload
      );

      saveHotels(state.hotels);
      saveFavorites(state.favorites);
    },

    updateHotel: (state, action) => {
      const index = state.hotels.findIndex(
        (hotel) => hotel.id === action.payload.id
      );

      if (index !== -1) {
        state.hotels[index] = action.payload;
      }

      saveHotels(state.hotels);
    },

    toggleFavorite: (state, action) => {
      const hotelId = action.payload;

      if (state.favorites.includes(hotelId)) {
        state.favorites = state.favorites.filter(
          (id) => id !== hotelId
        );
      } else {
        state.favorites.push(hotelId);
      }

      saveFavorites(state.favorites);
    },

    removeFavorite: (state, action) => {
      state.favorites = state.favorites.filter(
        (id) => id !== action.payload
      );

      saveFavorites(state.favorites);
    },

    clearFavorites: (state) => {
      state.favorites = [];
      saveFavorites(state.favorites);
    },
  },
});

export const {
  addHotel,
  deleteHotel,
  updateHotel,
  toggleFavorite,
  removeFavorite,
  clearFavorites,
} = hotelsSlice.actions;

export default hotelsSlice.reducer;