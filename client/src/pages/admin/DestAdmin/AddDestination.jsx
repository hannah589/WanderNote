import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDestinations } from '../../../context/DestinationsContext';
import Button from '../../../components/Button';

import destinationSchema from '../../../../validation/destinationSchema';
import { validate } from '../../../utils/validate';

function AddDestination({onClose}) {
  const navigate = useNavigate();

  const { addDestination } = useDestinations();

  const [formData, setFormData] = useState({
    city: '',
    country: '',
    continent: '',
    category: '',
    description: '',
    image: '',
    tourismUrls: '',
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState({});

  //deconstruct the form state
  const {
    city,
    country,
    continent,
    category,
    description,
    image,
    tourismUrls,
  } = formData;


  //track change from form fields
  function onChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    // Clear the field's validation error
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));

    // Clear the general server error
    setServerError('');
  }

  //handle submit function
  async function handleSubmit(e){
    e.preventDefault();

    const newErrors = validate(destinationSchema, formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    // Default image
    const defaultImage = 'https://images.pexels.com/photos/102159/pexels-photo-102159.jpeg';

    // Create destination object
    const newDestination = {
      city,
      country,
      description,
      continent,
      category,
      image: image.trim() ? image : defaultImage,
      tourismUrls: tourismUrls ? [tourismUrls] : []
    };

    try {
      // Dispatch Redux action
      await addDestination(newDestination);
      // Redirect after successful addition
      navigate('/destinations');
    } catch (error) {
      console.error('Error adding destination:', error);

      const message = error.response?.data?.message;
      setServerError(
        message || 'Unable to add destination. Please try again.'
      );
    }
  };

  return (
    <div className="container">
      <div className="headingContainer">
          <h3>Add destination</h3>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="formInputs">

            <div className="input-group">
              <label htmlFor="city">City</label>
              <input
                type="text"
                id="city"
                placeholder="Kyoto"
                required
                name="city"
                value={city}
                onChange={onChange}
                className={errors.city ? "inputError" : ""}
              />
              {errors.city && (
                <p className={errors.city ? "errorMessage" : ""}>{errors.city}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="country">Country</label>
              <input
                type="text"
                id="country"
                placeholder="Japan"
                required
                name="country"
                value={country}
                onChange={onChange}
                className={errors.country ? "inputError" : ""}
              />
              {errors.country && (
                <p className={errors.country ? "errorMessage" : ""}>{errors.country}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="description">Description</label>
              <input
                type="text"
                id="description"
                placeholder="Description"
                required
                name="description"
                value={description}
                onChange={onChange}
                className={errors.description ? "inputError" : ""}
              />
              {errors.description && (
                <p className={errors.description ? "errorMessage" : ""}>{errors.description}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="image">Image URL</label>
              <input
                type="text"
                id="image"
                placeholder="Image URL"
                name="image"
                value={image}
                onChange={onChange}
                className={errors.image ? "inputError" : ""}
              />
            </div>

            <div className="input-group">
              <label htmlFor="continent">Continent</label>
              <select
                id="continent"
                required
                name="continent"
                value={continent}
                onChange={onChange}
                className={errors.continent ? "inputError" : ""}
              >
                <option value="">Select a continent</option>
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Africa">Africa</option>
                <option value="North America">North America</option>
                <option value="South America">South America</option>
                <option value="Australia">Australia</option>
                <option value="Antarctica">Antarctica</option>
              </select>
              {errors.continent && (
                <p className={errors.continent ?  "errorMessage" : ""}>{errors.continent}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                required
                name="category"
                value={category}
                onChange={onChange}
                className={errors.category ? "inputError" : ""}
              >
                <option value="">Select a category</option>
                <option value="Beach">Beach</option>
                <option value="Culture">Culture</option>
                <option value="Adventure">Adventure</option>
                <option value="City">City</option>
                <option value="Nature">Nature</option>
              </select>
              {errors.category && (
                <p className={errors.category ?  "errorMessage" : ""}>{errors.category}</p>
              )}
            </div>

            <div className="input-group">
              <label htmlFor="tourismUrls">Tourism URLs</label>
              <input
                type="text"
                id="tourismUrls"
                placeholder="Tourism URL"
                name="tourismUrls"
                value={tourismUrls}
                onChange={onChange}
                className={errors.tourismUrls ? "inputError" : ""}
              />
              {errors.tourismUrls && (
                <p className={errors.tourismUrls ?  "errorMessage" : ""}>{errors.category}</p>
              )}
            </div>
          </div>

          {serverError && (
            <p className="errorMessage">{serverError}</p>
          )}

          <div className="btnContainer">
            <Button type="submit" value="Add Destination">
              Add Destination
            </Button>
          </div>
      </form>
    </div>
  );
}

export default AddDestination;
