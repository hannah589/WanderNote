import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import styles from "./DestinationCard.module.css"
import Button from "../components/Button"
import { Heart, Pencil, Trash, MapPin } from 'lucide-react'
import optimiseImage from '../utils/optimiseImage'

//CONTEXT
import { useDestinations } from "../context/DestinationsContext";
import { useAuth } from "../context/AuthContext";

function DestinationCard({id, image, city, continent, country }) {
  const navigate = useNavigate();
 
  //2. destructure the delete function value from context
  const { deleteDestination } = useDestinations();
  const { isAuth, isAdmin } = useAuth();

  async function onDelete(id){
    // check that the function is called
    console.log('onDelete called - DestinationCard.jsx');
    // check id was passed through
    console.log(`ID clicked: ${id}`);

    try {
      // Call the API delete function
      await deleteDestination(id);
      console.log('Destination deleted');
      navigate(0); // Reload the previous page
    } catch (error) {
      console.error('Failed to delete destination:', error);
    }
  }

  //state to change favourite icon 
  const [liked, setLiked] = useState(false);

  function handleFavourite() {
    setLiked(prev => !prev);
  }
  
  return (
    <div className={styles.card}>
      <button 
        className={`${styles.likeButton} ${liked ? styles.active : ""}`}
        onClick={handleFavourite}
      >
        {liked ? <Heart fill="#111" /> : <Heart />}
      </button>

      <Link to={`/destinations/${id}`}>
        <div className={styles.img_box}>
          <img
            src={optimiseImage(image)}
            alt={country || "Destination Image"} 
            loading="lazy"
            decoding="async"
          /> 
        </div>  
        <div className={styles.cardContent}>
          <div>
            <p>{continent}</p>
          <div className={styles.cardHeading}>
            <MapPin size={32} />
            <h3>{city}, {country}</h3>
          </div>
          </div>
          
          <Button size="lg">Explore destination</Button>
        </div>
      </Link>
      
      {
        (isAdmin && isAuth) &&
        <div className={styles.actions}>
          <Link 
            to={`/admin/dest-edit/${id}`} 
            className={styles.btn}
          >
            <Pencil /> Edit
          </Link>

          <button
            onClick={() => onDelete(id)}
            className={styles.btn}
          >
            <Trash /> Delete
          </button>
        </div>
      }
    </div>
  )
}

export default DestinationCard