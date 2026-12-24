import { Link } from "react-router-dom"
//import { useAuth } from "../context/AdminContext"
import PageHeader from "../components/PageHeader"
import Button from "../components/Button"
import styles from "./Favourites.module.css"

function Favourites() {
  //const { user } = useAuth();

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
