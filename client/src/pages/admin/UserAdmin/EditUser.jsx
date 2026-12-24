import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useUser } from "../../../context/UserContext";
import Button from '../../../components/Button';


function EditUser() {
  // Get the id from URL
  const { id: paramId } = useParams();
  const id = Number(paramId);

  // To make use of the useNavigate hook
  const navigate = useNavigate();

  // Get state and update function from Context
  const { getUserById, updateUser } = useUser();

  // Create state for our form
  const [formData, setFormData] = useState({
    id: '',
    firstName: '',
    lastName: '',
    email: '',
    image: '',
    Admin: '',
    password: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  useEffect(()=>{
    async function fetchUser(){

    try {
      const user = await getUserById(id);
      console.log(user)

      // Check for a user after populating the form data
      if (!user) {
        return (
          <section className="error">
            <h2>User not found!!!</h2>
          </section>
        );
      }

      setFormData({
        id: user?.id,
        firstName: user?.firstName || '',
        lastName: user?.lastName || '',
        email: user?.email || '',
        image: user?.image || '',
        Admin: user?.isAdmin,
        password: user?.password || '',
        errors: {}
      });
    } catch (error) {
      console.error('Error loading user:', error);
    }
  }

  fetchUser()
},[id, getUserById])
   
  // Destructure form data
  const {
    firstName,
    lastName,
    email,
    image,
    isAdmin,
    password,
  } = formData;

  // Update form state when an input changes
  function onChange(e) {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));

    setErrors(prev => ({
      ...prev,
      [e.target.name]: ''
    }));
  }

  // Handle form submit
  async function handleSubmit(e) {
    // Prevent page refresh
    e.preventDefault();

    console.log('handleSubmit EditUsers.jsx');

    // Clear previous errors
    setFormData(prev => ({
      ...prev,
      errors: {}
    }));

    // Create updated user object
    const updUser = {
      id,
      firstName,
      lastName,
      email,
      image,
      isAdmin,
      password
    };
    console.log(updUser);

    updateUser(updUser);
    // Redirect to user table
    navigate('/admin/users');
  }

  return (
    <>
      <div className="container">
        <div className="heading">
          <h2>Edit User</h2>
        </div>

        <div className='card-body'>
          <form onSubmit={handleSubmit}>
            <div className='input-group'>
              <label htmlFor='firstName'>First Name</label>
              <input
                type='text'
                className={`form-control ${errors.firstName ? "is-invalid" : ''}`}
                id='firstName'
                placeholder='First Name'
                name='firstName'
                value={firstName}
                onChange={onChange}
              />
              {errors.firstName && (
                <div className='invalid-feedback'>
                  {errors.firstName}
                </div>
              )}
            </div>

            <div className='input-group'>
              <label htmlFor='lastName'>Last Name</label>
              <input
                type='text'
                className={`form-control ${errors.lastName ? "is-invalid" : ''}`}
                id='lastName'
                placeholder='Last Name'
                name='lastName'
                value={lastName}
                onChange={onChange}
              />
              {errors.lastName && (
                <div className='invalid-feedback'>
                  {errors.lastName}
                </div>
              )}
            </div>

            <div className='input-group'>
              <label htmlFor='email'>Email</label>
              <input
                type='email'
                className={`form-control ${errors.email ? "is-invalid" : ''}`}
                id='email'
                placeholder='email@somewhere.com'
                name='email'
                value={email}
                onChange={onChange}
              />
              {errors.email && (
                <div className='invalid-feedback'>
                  {errors.email}
                </div>
              )}
            </div>

            <div className='input-group'>
              <label htmlFor='image'>Image</label>
              <input
                type='text'
                className={`form-control ${errors.image ? "is-invalid" : ''}`}
                id='image'
                placeholder='Image'
                name='image'
                value={image}
                onChange={onChange}
              />
              {errors.image && (
                <div className='invalid-feedback'>
                  {errors.image}
                </div>
              )}
            </div>

            <div className="input-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              className={`form-control ${errors.password ? "is-invalid" : "is-valid"}`}
              id="password"
              placeholder="******"
              name="password"
              value={password}
              onChange={onChange}
            />
            {/* Error message rendering */}
            {errors.password && (
              <div className="invalid-feedback">{errors.password}</div>
            )}
          </div>

            <div className='btnContainer'>
              <Button type="submit">
                Save Changes
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}

export default EditUser;
