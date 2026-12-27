import { Link } from "react-router-dom"
import { useFavourites } from '../context/FavouritesContext';
import DestinationCard from '../components/DestinationCard';
import PageHeader from "../components/PageHeader"
import Button from "../components/Button"
import styles from "./Favourites.module.css"
import Container from "../components/Container";

function Favourites() {
    const { favouritesList } = useFavourites();

  return (
    <>
      <PageHeader
        title="Favourites"
        subtitle="A personal archive of valleys, islands, and architectural retreats to inspire your future adventures."
      />

      {favouritesList.length === 0 ? (
        <div className={styles.signIn}>
          <p>Sign in to access saved favourites</p>
          <Link to="/signin">
            <Button>Sign In</Button>
          </Link>
        </div>
      ) : (
        <Container>
          {favouritesList.map(favourite => (
            <DestinationCard
              key={favourite.id}
              destination={favourite.Destination}
            />
          ))}
        </Container>
      )}      
    </>
  )
}

export default Favourites
