import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './styles.css'

import ScrollToTop from './utils/ScrollToTop.jsx'

// Import Provider & store for react-redux
import { Provider } from 'react-redux';
import { store } from './store/store.js';
// Import the required Redux actions/selectors
import { loadUser } from './slices/authSlice.js';
import setAuthToken from './utils/setAuthToken.js';

// Check whether an authentication token exists in localStorage
const token = localStorage.getItem('token');
console.log(token);

if (token){
  console.log('Setting token...');
  // Set the authentication token in HTTP request headers
  setAuthToken(token);
  // Fetch the authenticated user's information and update the auth state
  store.dispatch(loadUser());
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <ScrollToTop />
        <App />
      </Provider>
    </BrowserRouter>
  </StrictMode>,
)
