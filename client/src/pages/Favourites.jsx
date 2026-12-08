import { Link } from "react-router-dom"
import PageHeader from "../components/PageHeader"
import Button from "../components/Button"
import styles from "./Favourites.module.css"

function Favourites() {

  return (
    <>
      <PageHeader
        title="Favourites"
        subtitle="A personal archive of valleys, islands, and architectural retreats to inspire your future adventures."
      />
      
      <div className={styles.signIn}>
        <p>Sign in to access saved favourites</p>
        <Link to="/signin">
          <Button>Sign In</Button>
        </Link>
      </div>
    </>
  )
}

export default Favourites
