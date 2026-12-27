import { useState } from "react";
//import the context define in DestinationContext.jsx
import { favouritesContext } from "./FavouritesContext.jsx";
import axios from 'axios';

const baseURL = `${import.meta.env.VITE_API_URL}/favourites`;

export const FavouritesProvider = ({ children }) => {
  const [favouritesList, setFavouritesList] = useState([]);

  //Create functions that will update the state, when call API 
  // CREATE/ADD new Destination. works
  async function addFavourite(destination) {
    console.log('Add new destination - favouritesContextProvider.jsx', destination);

    try {
      const res = await axios.post(`${baseURL}/add`, destination);

      console.log('CONTEXT - Add Favourite:', res.data);

      const newList = [...favouritesList, res.data]
      setFavouritesList(newList);
    } catch (error) {
      console.error('Error adding destination:', error);
    }
  };

  // READ/GET all. works
  async function getAllFavourites() {
    console.log('GET all favourites - favouritesProvider.jsx');

    try {
      //get req to get all api endpoint
      const res = await axios.get(baseURL);
      //log data to console
      console.log('Get all favourites:', res.data);
      //set and add all the data to the destinationList state
      setFavouritesList(res.data);
    } catch (error) {
      console.error('Error getting all favourites:', error);
    }
  };


  // DELETE 
  const deleteFavourite = async (id) => {
    id = Number(id);
    console.log('deleteFavourite - FavouritesProvider.jsx', id);

    try {
      //send request to api/backend
      await axios.delete(`${baseURL}/delete/${id}`);

      // Remove Destination from state
      // using filter to create a new array without the the product that has the matching id
      const newList = favouritesList.filter(f => f.id !== f)

      //update state
      setFavouritesList(newList);
    } catch (error) {
      console.error('Failed to delete favourite:', error);
      throw error;
    }
  };

  return (
    <favouritesContext.Provider
      value={{
        favouritesList,
        addFavourite,
        getAllFavourites,
        deleteFavourite,
        
      }}>
      {children}
    </favouritesContext.Provider>
  );
};