
import { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import Button from '../../components/Button';
import { Spinner } from "flowbite-react";
import { useAuth } from '../../context/AuthContext';
import { loginSchema } from '../../../validation/authSchema';
import { validate } from '../../utils/validate';

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  // Form state
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Loading and error states
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');

  // Destructure form data
  const { email, password } = formData;

  // Update form fields
  function onChange(e) {
    const { name, value } = e.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear field validation error
    setErrors(prev => ({
      ...prev,
      [name]: ''
    }));

    // Clear server error
    setServerError('');
  }

  // Submit login form
  async function handleSubmit(e) {
    e.preventDefault();

    // Validate form data
    const newErrors = validate(loginSchema, formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setIsLoading(true);
    setServerError('');

    try {
      // Authenticate user
      await login({ email, password });

      // Navigate only after successful login
      navigate('/');
      
    } catch (err) {
      console.error('Login failed:', err);

      setServerError(
        err?.response?.data?.msg ||
        err?.response?.data?.message ||
        err?.message ||
        'Unable to login. Please try again.'
      );

    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="form-container">
      <div className="form-box">

        <form onSubmit={handleSubmit} noValidate>

          <div className="heading">
            <h1>Login</h1>
          </div>

          {/* Email */}
          <div className="input-group">
            <label htmlFor="email">Email address</label>

            <input
              type="email"
              id="email"
              name="email"
              placeholder="example@email.com"
              required
              value={email}
              onChange={onChange}
              className={errors.email ? "inputError" : ""}
            />

            {errors.email && (
              <p className="errorMessage">
                {errors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div className="input-group">
            <label htmlFor="password">Password</label>

            <input
              type="password"
              id="password"
              name="password"
              placeholder="Password"
              required
              value={password}
              onChange={onChange}
              className={errors.password ? "inputError" : ""}
            />

            {errors.password && (
              <p className="errorMessage">
                {errors.password}
              </p>
            )}
          </div>

          {/* Server error */}
          {serverError && (
            <p className="errorMessage">
              {serverError}
            </p>
          )}

          {/* Submit button */}
          <Button
            className="login-btn w-full"
            type="submit"
            disabled={isLoading}
          >
            {isLoading ? <Spinner /> : "Log in"}
          </Button>

          <p>
            Don't have an account?{' '}
            <Link className="link" to="/register">
              Sign Up
            </Link>
          </p>

        </form>
      </div>
    </div>
  );
}

export default Login;
