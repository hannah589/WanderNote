//Context Provider holds state and the API functions, that change the state
//import useState to store the destinations data list
import { useState } from "react";
//import the context define in DestinationContext.jsx
import { DestinationsContext } from "./DestinationsContext.jsx";
//import data from data file
//import { data } from "../data/data.js"
//axios sends HTTP request from web browser/node.js to server. Handles the api data
import axios from 'axios';

const destURL = `${import.meta.env.VITE_API_URL}/destinations`;

//Create the provider to pass the state and event functions down to the components that will use them. 
//This is done by wrapping the component tree/routes in the provider, in App.jsx.
export const DestinationsProvider = ({ children }) => {
  //create the state variable to hold the destinations list and functions to update it. The initial state is an empty db array. data in useState if, using a seed file
  const [destinationsList, setDestinationsList] = useState([]);

  //Create functions that will update the state, when call API 
  // CREATE/ADD new Destination. works
  async function addDestination(newDestination) {
    console.log('Add new destination - DestinationsContextProvider.jsx', newDestination);

    try {
      const res = await axios.post(`${destURL}/add`, newDestination);

      console.log('CONTEXT - Add Destination:', res.data);
      //Add the new destination data to the current, existing list. use the spread operator ...array = copies the current array
      //set the new state
      const newList = [...destinationsList, res.data]
      setDestinationsList(newList);
    } catch (error) {
      console.error('Error adding destination:', error);
    }
  };

  // READ/GET all. works
  async function getAllDestinations() {
    console.log('GET all destinations - DestinationsProvider.jsx');

    try {
      //get req to get all api endpoint
      const res = await axios.get(destURL);
      //log data to console
      console.log('Get all destinations:', res.data);
      //set and add all the data to the destinationList state
      setDestinationsList(res.data);
    } catch (error) {
      console.error('Error getting all destinations:', error);
    }
  };

  // READ/GET by id
  async function getDestinationById(id) {
    console.log('getDestinationsById - DestinationsProvider.jsx');

    try {
      const res = await axios.get(`${destURL}/${id}`);
      console.log('Get destination by ID:', res.data);
      return res.data;
    } catch (error) {
      console.error('Error getting destination by id:', error);
      throw error;
    }
  };

  const getDestinationByName = async (name) => {
    console.log('getDestinationsByName - DestinationsContextProvider.jsx');

    try {
      //encodeURIComponent, to contain spaces in the url
      const res = await axios.get(
        `${destURL}/name/${encodeURIComponent(name)}`
      );
      console.log('Get destination by name:', res.data);
      return res.data;
    } catch (error) {
      console.error('Error getting destination by name:', error);
    }
  };

  // UPDATE existing Destination
  const updateDestination = async (updatedDestination) => {
    console.log('updateDestination - DestinationProvider.jsx', updatedDestination);
    const id = Number(updatedDestination.id);

    try {
      const res = await axios.put(`${destURL}/edit/${id}`, updatedDestination);
      console.log('Destination updated:', res.data);

      // Update the Destination in state
      //set the destination list to the new upadted list
      //map function to create a new array with the updated data , if id dont match use and keep the current state value
      if (res){
         const newList = destinationsList.map(
          d => d.id === id ? res.data : d
        );

        //set the list to the new, updated list
        setDestinationsList(newList)
      }
    } catch (error) {
      console.error('Error updating Destination:', error);
      throw error;
    }
  };

  // DELETE Destination
  const deleteDestination = async (id) => {
    id = Number(id);
    console.log('deleteDestination - DestinationContextProvider.jsx', id);

    try {
      //send request to api/backend
      await axios.delete(`${destURL}/delete/${id}`);

      // Remove Destination from state
      // using filter to create a new array without the the product that has the matching id
      const newList = destinationsList.filter(d => d.id !== d)

      //update state
      setDestinationsList(newList);
    } catch (error) {
      console.error('Failed to delete destination:', error);
      throw error;
    }
  };

  // Search Destination
  const searchDestinations = async (destination) => {
    console.log('searchDestination - DestinationContextProvider.jsx', destination);

    try {
      //send request to api
      const res = await axios.get(`${destURL}/search`,{params: {search: destination.trim()}});
      console.log("Search results:", res.data);
      setDestinationsList(res.data);
    } catch (error) {
      console.error('Error searching Destination:', error);
      throw error;
    }
  };

  //create the return
  //this will return the provider that can access all value: state and function through DestinationContext 
  return (
    <DestinationsContext.Provider
      value={{
        destinationsList,
        addDestination,
        getAllDestinations,
        getDestinationById,
        getDestinationByName,
        updateDestination,
        deleteDestination,
        searchDestinations,
      }}>
      {children}
    </DestinationsContext.Provider>
  );
};