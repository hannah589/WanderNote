import { useEffect } from "react";
import PageHeader from "../components/PageHeader";
import Container from '../components/Container'
import DestinationCard from '../components/DestinationCard'
import { useDestinations } from "../context/DestinationsContext";

function Destinations() {

  //destruct the values from the useDestinations context provider, to use the state and functions
  const { destinationsList, getAllDestinations } = useDestinations();

  //use effect to get all destinations from the server, when the page mounts and mount when state changes
  useEffect(() => {
    getAllDestinations();
  }, [getAllDestinations]);
  
  //number of destinations
  const results = destinationsList.length;

  return (
    <>
      <PageHeader 
        title="Explore destinations across the world"
        subtitle="Discover vibrant cities, cultural capitals, peaceful sanctuaries, and breathtaking natural wonders across all seven continents"
      />

      <section>
        <p>{`Results (${results})`}</p>
        <Container>
          {
            destinationsList.map((d)=>(
              <DestinationCard
                key={d.id}
                id={d.id}
                image={d.image}
                continent={d.continent}
                city={d.city}
                country={d.country}
              />
            ))
          }
        </Container>
      </section>
    </>
  )
}

export default Destinations
