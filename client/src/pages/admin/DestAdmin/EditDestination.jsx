import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDestinations } from "../../../context/DestinationsContext";
import Button from '../../../components/Button'

function EditDestination() {
  //get the id from the URL
  let { id } = useParams();
  id = Number(id);
  // Log out the id
  console.log(id)

  //use useNavigate
  const navigate = useNavigate();

  //get functions from context
  const { getDestinationById, updateDestination } = useDestinations();

  // Create states for form and set the initial data from the db. some data might have nothing. use the or blank string
  const [formData, setFormData] = useState({
    id: '',
    city: '',
    country: '',
    continent: '',
    category: '',
    description: '',
    image: '',
    tourismUrls: '',
    errors: {}
  });

  useEffect(()=>{
    async function fetchDestination() {
      //wait for api response
      //get the destination using the id from the url
      try {
        const destination = await getDestinationById(id);
        console.log(destination)

        //check if we have a destination
        if(!destination){
          return (
            <section className='text-danger'>
              <h2>No destination found!</h2>
            </section>
          )
        }

        setFormData({
          id: destination?.id,
          city: destination?.city || '',
          country: destination?.country || '',
          continent: destination?.continent || '',
          category: destination?.category || '',
          description: destination?.description || '',
          image: destination?.image || '',
          tourismUrls: destination?.tourismUrls || '',
          errors: {}
        })
      } catch (error) {
        console.error('Error loading destination:', error);
      }
    }


    fetchDestination()
  },[id, getDestinationById])
  
  // Destructure the form data.
  const { city, country, continent, category, description, image, tourismUrls, errors } = formData;

  //track change from form fields
  function onChange(e){
    setFormData({
      ...formData, [e.target.name]: e.target.value}
    );
  }
  
  async function handleSubmit(e){
    e.preventDefault();
    // Check that the function is called
    console.log('HandleSubmit - EditDestination.jsx - Running');

    // Clear any previous errors
    setFormData(prev => ({
      ...prev,
      errors: {}
    }));

    
    // Create a newDestination object. 
    //It replace the current object in the db, to update.
    const updDestination = {
      id,
      city,
      country, 
      continent, 
      category,
      description, 
      image,
      tourismUrls: tourismUrls
      .split('\n')
      .map(url => url.trim())
      .filter(url => url !== '')
    }
  
    //check before sending the updated destination
    console.log(updDestination)
    //send the updated dest to our state or API
    updateDestination(updDestination)
    //redirect user to dest page after submit
    navigate('/destinations')
  }

  return (
    <>
      <div className="container">
          <div className="heading">
            <h2>Edit Destination</h2>
          </div>
        
          <form onSubmit={handleSubmit}>
            <div className="twoCol-inputGroup">
              <div className="input-group">
              <label for="city">City</label>
              <input 
                type="city" 
                id="city"
                placeholder='city'
                name='city'
                required 
                value={city}
                onChange={onChange}
                className={`form-control ${errors.city ? "is-invalid" : "is-valid"}`}
              />
              {errors.city && 
                <div className='invalid-feedback'>
                  {errors.city} 
                </div>
              }
            </div>

            <div className="input-group">
              <label for="country">Country</label>
              <input 
                type="country" 
                id="country"
                placeholder='country'
                name='country'
                required 
                value={country}
                onChange={onChange}
                className={`form-control ${errors.country ? "is-invalid" : "is-valid"}`}
              />
              {errors.country && 
                <div className='invalid-feedback'>
                  {errors.country} 
                </div>
              }
            </div>
          </div>

          <div className="twoCol-inputGroup">
            <div className="input-group">
              <label htmlFor="continent">Continent:</label>
              <select  
                id="continent"
                name="continent"
                value={continent}
                onChange={onChange}
              >
                <option value="Asia">Asia</option>
                <option value="Europe">Europe</option>
                <option value="Africa">Africa</option>
                <option value="North America">North America</option>
                <option value="South America">South America</option>
                <option value="Australia">Australia</option>
                <option value="Antarctica">Antarctica</option>
              </select>
            </div>

            <div className="input-group">
              <label htmlFor="category">Category:</label>
              <select 
                id="category"
                name="category" 
                value={category}
                onChange={onChange}
              >
                <option value="Beach">Beach</option>
                <option value="Culture">Culture</option>
                <option value="Adventure">Adventure</option>
                <option value="City">City</option>
                <option value="Nature">Nature</option>
              </select>
            </div>
          </div>
            
          <div className="input-group">
            <label htmlFor="image">Image:</label>
            <input
              className={`htmlForm-control ${errors.image ? "is-invalid" : ""}`}
              type="text"
              id="image"
              placeholder="Paste image URL here"
              name="image"
              value={image}
              onChange={onChange}
            />
              {errors.image && (
                <div className="invalid-feedback fs-3 d-block">
                  {errors.image}
                </div>
              )}
          </div>

          <div className="input-group">
            <label htmlFor="country">Description:</label>
            <textarea 
              rows="4"
              id="description"
              placeholder='Type description here...'
              name='description'
              required 
              value={description}
              onChange={onChange}
              className={`htmlForm-control ${errors.description ? "is-invalid" : "is-valid"}`}
            />
            {errors.country && 
              <div className='invalid-feedback'>
                {errors.description} 
              </div>
            }
          </div>


            <div className="input-group">
            <label htmlFor="tourism_urls">Tourism URLs:</label>
            <textarea
              rows="2"
              id="tourism_url"
              placeholder="Tourism URL"
              name="tourismUrls"
              value={tourismUrls}
              onChange={onChange}
            />
            </div>
            <div className="btnContainer">
              <Button 
                className="login-btn" 
                type="submit"
                value='Edit Destination'
              >
                Edit Destination
              </Button>
            </div>
          </form>
        </div>
    </>
  )
}

export default EditDestination
