// Import needed components
// Navigate / Outlet from react-router
import { Navigate, Outlet } from 'react-router-dom';
import styles from './AdminDashboard.module.css';
import { useAuth } from '../../context/AuthContext';
import DashboardLinks from './DashboardLinks';

function AdminDashboard() {

  const { isAuth, isAdmin } = useAuth();

  // Redirect the user if they are not authenticated and not admin
  if ( !isAuth && !isAdmin ){
    return <Navigate to='/login' />
  }

  // Output a message if we have an error
  // if(error){
  //   return <div className='text-danger'>{error}</div>
  // }

  // Set the return. 
  // one side, the dashboard navigation
  // The other side is the <Outlet /> which will render 
  // the child components.
  return (
    <>
      <h1>Admin Dashboard</h1>

      <div className={styles.adminDashboard}>
      <aside className={styles.sidebar}>
        <DashboardLinks />
      </aside>
      <section className={styles.adminContent}>
        {/* need to use outlets here */}
        <Outlet />
      </section>
    </div>
    </>
    
  )
}

export default AdminDashboard;
