import { useState } from 'react'
import axios from 'axios';

//import context define in context
import { AdminContext } from "./AdminContext"

const adminURL = `${import.meta.env.VITE_API_URL}/admin`;

export function AdminProvider({ children }){
  //store the url of the image used in the home page
  const [heroImage, setHeroImage] = useState(() => localStorage.getItem('heroImage') || '') 
  //store image list in an array in the server
  const [imageList, setImageList] = useState([]) 

  async function fetchImageList(){
    console.log('Getting image list')
    try {
      const res = await axios.get(`${adminURL}/getImageList`);
      console.log(res.data)
      setImageList(res.data);
      return res.data
    } catch (err) {
      return err.message
    }
  };

  async function fetchImageURL(imageName) {
  console.log('Image name received:', imageName);

  try {
    const res = await axios.get(
      `${adminURL}/getImageURL/${encodeURIComponent(imageName)}`
    );

    console.log('API returned:', res.data);

    setHeroImage(res.data);
    localStorage.setItem('heroImage', res.data);

    return res.data;

  } catch (err) {
    console.log('Fetch image URL error:', err);
    throw err;
  }
}

  return(
    <AdminContext.Provider value={{
      heroImage,
      setHeroImage,
      imageList,
      fetchImageList,
      fetchImageURL, 
    }}>
      {children}
    </AdminContext.Provider> 
  )
}
