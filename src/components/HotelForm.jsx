
import { useEffect, useState } from 'react';
import { Plus, X } from 'lucide-react';

const emptyForm = {
  title: '',
  description: '',
  latitude: '',
  longitude: '',
  address: '',
  price: '',
  image: '',
  images: [],
  foodFacilities: [],
  amenities: [],
};

const foodOptions = [
  'Breakfast',
  'Lunch',
  'Dinner',
  'Restaurant',
  'Room Service',
  'Vegetarian Food',
  'Non-Vegetarian Food',
];

const amenityOptions = [
  'Free Wi-Fi',
  'Swimming Pool',
  'Gym',
  'Spa',
  'Air Conditioning',
  'Free Parking',
  '24/7 Reception',
  'Laundry',
];

function HotelForm({ initialData, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (initialData) {
      setForm({
        ...emptyForm,
        ...initialData,
        images: initialData.images || [],
        foodFacilities: initialData.foodFacilities || [],
        amenities: initialData.amenities || [],
      });
    } else {
      setForm(emptyForm);
    }

    setError('');
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleImages = (event) => {
    const files = Array.from(event.target.files || []);

    if (form.images.length + files.length > 6) {
      setError('You can upload a maximum of 6 images.');
      return;
    }

    if (files.some((file) => file.size > 3 * 1024 * 1024)) {
      setError('Each image must be smaller than 3 MB.');
      return;
    }

    Promise.all(
      files.map(
        (file) =>
          new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onloadend = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          })
      )
    )
      .then((newImages) => {
        setForm((previous) => {
          const images = [...previous.images, ...newImages];

          return {
            ...previous,
            images,
            image: previous.image || images[0] || '',
          };
        });

        setError('');
      })
      .catch(() => {
        setError('Unable to read the selected images.');
      });

    event.target.value = '';
  };

  const removeImage = (index) => {
    setForm((previous) => {
      const images = previous.images.filter(
        (_, imageIndex) => imageIndex !== index
      );

      return {
        ...previous,
        images,
        image: images[0] || '',
      };
    });
  };

  const handleCheckbox = (field, value) => {
    setForm((previous) => {
      const current = previous[field];

      return {
        ...previous,
        [field]: current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.description.trim()) {
      setError('Please enter hotel title and description.');
      return;
    }

    if (
      form.latitude === '' ||
      form.longitude === '' ||
      !Number.isFinite(Number(form.latitude)) ||
      !Number.isFinite(Number(form.longitude)) ||
      Number(form.latitude) < -90 ||
      Number(form.latitude) > 90 ||
      Number(form.longitude) < -180 ||
      Number(form.longitude) > 180
    ) {
      setError('Enter valid latitude and longitude.');
      return;
    }

    if (form.price === '' || Number(form.price) <= 0) {
      setError('Price must be greater than zero.');
      return;
    }

    const images = form.images.length
      ? form.images
      : form.image
        ? [form.image]
        : [];

    setError('');

    onSubmit({
      ...form,
      image: images[0] || '',
      images,
      price: Number(form.price),
      latitude: Number(form.latitude),
      longitude: Number(form.longitude),
    });

    setForm(emptyForm);
  };

  return (
    <form className="hotel-form" onSubmit={handleSubmit}>
      <h2>{initialData ? 'Edit Hotel' : 'Add New Hotel'}</h2>

      <label>Hotel Title</label>
      <input
        name="title"
        value={form.title}
        onChange={handleChange}
        placeholder="Enter hotel name"
        required
      />

      <label>Description</label>
      <textarea
        name="description"
        value={form.description}
        onChange={handleChange}
        placeholder="Describe the hotel"
        rows="3"
        required
      />

      <label>Hotel Address</label>
      <textarea
        name="address"
        value={form.address}
        onChange={handleChange}
        placeholder="Enter full hotel address"
        rows="2"
      />

      <div className="form-grid">
        <div>
          <label>Latitude</label>
          <input
            type="number"
            step="any"
            name="latitude"
            value={form.latitude}
            onChange={handleChange}
            placeholder="13.0827"
            required
          />
        </div>

        <div>
          <label>Longitude</label>
          <input
            type="number"
            step="any"
            name="longitude"
            value={form.longitude}
            onChange={handleChange}
            placeholder="80.2707"
            required
          />
        </div>
      </div>

      <label>Price per night (₹)</label>
      <input
        type="number"
        min="1"
        name="price"
        value={form.price}
        onChange={handleChange}
        placeholder="Enter price"
        required
      />

      <label>Hotel Images (Maximum 6)</label>
      <input
        type="file"
        accept="image/*"
        multiple
        onChange={handleImages}
      />

      <div className="hotel-image-previews">
        {form.images.map((image, index) => (
          <div key={index} className="preview-item">
            <img src={image} alt={`Hotel ${index + 1}`} />

            <button
              type="button"
              onClick={() => removeImage(index)}
              aria-label="Remove image"
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>

      <label>Food Facilities</label>
      <div className="form-options">
        {foodOptions.map((option) => (
          <label key={option} className="option-item">
            <input
              type="checkbox"
              checked={form.foodFacilities.includes(option)}
              onChange={() =>
                handleCheckbox('foodFacilities', option)
              }
            />
            {option}
          </label>
        ))}
      </div>

      <label>Other Facilities</label>
      <div className="form-options">
        {amenityOptions.map((option) => (
          <label key={option} className="option-item">
            <input
              type="checkbox"
              checked={form.amenities.includes(option)}
              onChange={() =>
                handleCheckbox('amenities', option)
              }
            />
            {option}
          </label>
        ))}
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="submit">
          <Plus size={16} />
          {initialData ? 'Update Hotel' : 'Add Hotel'}
        </button>

        <button
          type="button"
          className="cancel-btn"
          onClick={onCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}

export default HotelForm;
