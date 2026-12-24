// import useParam to read URL parameters
import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { ExternalLink, MapPin, Pencil } from 'lucide-react';
import Map from "../components/Map";
import { useDestinations } from "../context/DestinationsContext";
import { useAuth } from "../context/AuthContext";
import styles from './DestinationsDetails.module.css'
import Button from "../components/Button";


function DestinationDetails() {
  //2. get id from from the url
  let { id } = useParams();
  id = Number(id)
  console.log("URL id: ", id);

  const { isAuth, isAdmin } = useAuth();

  // Get single destinations from context
  const { getDestinationById } = useDestinations();

  //state to store single destination data
  const [ singleDestination , setSingleDestination] = useState(null)

  //use destinations from the server, when the page mounts and id changes
  useEffect(() => {
    async function fetchDestination() {
    const data = await getDestinationById(id);
    setSingleDestination(data);
  }

    fetchDestination();
  }, [id, getDestinationById]);

  // Prevent trying to access .id before the API has returned
  if (!singleDestination) {
    return <p>Loading destination...</p>;
  }

  //console.log("Tourism Urls:", singleDestination.tourismUrls);
  //console.log("Is array:", Array.isArray(singleDestination.tourismUrls));
  //JSON.parse() = coverts json string into an array
  const tourismUrls = Array.isArray(singleDestination.tourismUrls)
    ? singleDestination.tourismUrls
    : JSON.parse(singleDestination.tourismUrls || "[]");


  return (
    <>
      <section>
        <div className={styles.eyebrow}>{singleDestination.continent} · {singleDestination.category}</div>
        <div className={styles.heading}>
          <span><MapPin size={56}/></span>
          <h2>{singleDestination.city}, {singleDestination.country}</h2>
        </div>
      </section>

      <section className={styles.destination_content}>
        <div className={styles.img_box}>
          <img 
            src={singleDestination.image}
            alt={singleDestination.country}
          />
        </div>
        <div className={styles.textContent}>
          <div className={styles.textSection}>
            <div>
              <h3>Cultural Essence</h3>
              <p className={styles.description}>{singleDestination.description}</p>
            </div>
            
            <div>
              <h3>Travel Resources</h3> 
              <ul className={styles.urlList}>
                {tourismUrls.map((tourismUrls, index) => (
                  <>
                    <li key={index} className={styles.externalLink}>
                      <a
                        href={tourismUrls}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {tourismUrls}
                      </a>
                      <ExternalLink />
                    </li>
                  </>
                ))}
              </ul>
            </div>
          </div>
            
          <div className={styles.btnContainer}>
            <Button>Save a note for your next visit</Button>
            {
              (isAdmin && isAuth) &&
              <Button className={styles.editBtn}>
                <Link 
                  to={`/admin/dest-edit/${id}`} 
                  className='flex gap-2'
                >
                  <Pencil /> Edit
                </Link>
              </Button>
            }
          </div>
        </div>
      </section>
      <section className={styles.map}>
        <h3>Locate Your Next Adventure</h3>
        <Map 
          city={singleDestination.city}
          country={singleDestination.country}
        />
      </section>
    </>
  )
}

export default DestinationDetails