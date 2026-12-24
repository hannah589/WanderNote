import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import Button from '../../components/Button';
import { Spinner } from "flowbite-react";
import { useAuth } from '../../context/AuthContext';
import { registerSchema } from '../../../validation/authSchema';
import { validate } from '../../utils/validate';

function SignUp() {
  const navigate = useNavigate();
 
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    image: '',
    password: '',
    passwordCompare: '',
  });

  const [isLoading, setIsLoading] = useState(false);

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  const {
    firstName,
    lastName,
    email,
    image,
    password,
    passwordCompare,
  } = formData;

  // Update form fields
  function onChange(e){
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

    // Clear previous errors
    setErrors(prev => ({
      ...prev,
      [e.target.name]: ''
    }));

    setServerError('');
  };

  async function handleSubmit(e){
    e.preventDefault();
    console.log('Submit function - Register.jsx');

    // Create an object to hold validation errors
    const newErrors = validate(registerSchema, formData);
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    if (password !== passwordCompare) {
      newErrors.password = 'Passwords do not match';
    }

    setIsLoading(true);

    try {
      // Wait for registration to finish
      await register({
        firstName,
        lastName,
        email,
        image,
        password
      });

      // Only redirect if registration succeeds
      navigate('/');

    } catch (err) {
      console.error('Registration failed:', err);

      setServerError(err?.message || 'Unable to Register. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <>
      <div className="form-container">
        <div className="form-box">
          <form onSubmit={handleSubmit} noValidate>

            <div className="heading">
              <h1>Register</h1>
              <p className="subtitle">Create an account</p>
            </div>

            <div className="input-group">
              <label htmlFor="firstName">First name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                placeholder="First Name"
                value={firstName}
                onChange={onChange}
                className={errors.firstName ? "inputError" : ""}
              />
              {errors.firstName && <p className={errors.firstName ? "errorMessage" : ""}>{errors.firstName} </p>}
            </div>

            <div className="input-group">
              <label htmlFor="lastName">Last name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                placeholder="Last Name"
                value={lastName}
                onChange={onChange}
                className={errors.lastName ? "inputError" : ""}
              />
              {errors.lastName && <p className={errors.lastName ? "errorMessage" : ""}>{errors.lastName}</p>}
            </div>

            <div className="input-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="email@somewhere.com"
                value={email}
                onChange={onChange}
                className={errors.email ? "inputError" : ""}
              />
              {errors.email && <div className={errors.email ? "errorMessage" : ""}>{errors.email}</div>}
            </div>

            <div className="input-group">
              <label htmlFor="image">Profile Picture</label>
              <input
                type="text"
                id="image"
                name="image"
                placeholder="Image URL"
                value={image}
                onChange={onChange}
                className={errors.image ? "inputError" : ""}
              />
              {errors.image && <p className={errors.image ? "errorMessage" : ""}>{errors.image}</p>}
            </div>

            <div className="input-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                placeholder="Password"
                value={password}
                onChange={onChange}
                className={errors.password ? "inputError" : ""}
              />
              {errors.password && <p className={errors.password ? "errorMessage": ""}>{errors.password}</p>}
            </div>

            <div className="input-group">
              <label htmlFor="passwordCompare">Re-enter Password</label>
              <input
                type="password"
                id="passwordCompare"
                name="passwordCompare"
                placeholder="Re-enter Password"
                value={passwordCompare}
                onChange={onChange}
                className={errors.passwordCompare ? "inputError" : ""}
              />
              {errors.passwordCompare && <p className={errors.passwordCompare ? "errorMessage" : ""}>{errors.passwordCompare}</p>}
            </div>

            {serverError && (<p className="errorMessage">{serverError}</p>)}

            <Button
              className="btn"
              type="submit"
              disabled={isLoading}
            >
              { isLoading ? <Spinner/> : "Sign up"}
            </Button>

            <p className="register">
              Already have an account?
              <Link to="/login">Log In</Link>
            </p>

          </form>
        </div>
      </div>
    </>
  );
}

export default SignUp;
