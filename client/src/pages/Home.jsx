import { useState, useEffect } from "react";
import { Link } from 'react-router-dom'
import HeroSection from "../components/HeroSection";
import Container from '../components/Container'
import DestinationCard from '../components/DestinationCard'
import styles from './Home.module.css'
import { Compass, Parasol, BuildingComplex, Landmark, MountainSnow, Trees, ArrowRight } from 'lucide-react';
import { useDestinations } from "../context/DestinationsContext";
import { useAdmin } from "../context/AdminContext"


function Home() {

  const { heroImage } = useAdmin();
  console.log(heroImage);

  const { destinationsList, getAllDestinations } = useDestinations();

  // Get destinations from API
  useEffect(() => {
    getAllDestinations();
  }, []);

  //state for category selection
  const [selectedCategory, setSelectedCategory] = useState("all");

  const categories = [
  { value: "all", label: "All Destination", icon: Compass },
  { value: "beach", label: "Beach", icon: Parasol },
  { value: "culture", label: "Culture", icon: Landmark },
  { value: "adventure", label: "Adventure", icon: MountainSnow },
  { value: "city", label: "City", icon: BuildingComplex },
  { value: "nature", label: "Nature", icon: Trees },
];

  //filter category based off the category field, in the destinations database
  const filteredDestinations =
  selectedCategory === "all"
    ? destinationsList
    : destinationsList.filter(
        (destination) =>
          destination.category?.toLowerCase() === selectedCategory
      );

  //sort by most visited and only show the top 8, using the sort array. 
  const topDestinations = [...filteredDestinations] .sort((a, b) => b.visitCount - a.visitCount) .slice(0, 8);
        
  const getPillClass = (category) =>
    `${styles.pill} ${
      selectedCategory === category 
        ? styles.active 
        : ""
  }`;

  return (
    <>
      <HeroSection 
        title="Find your next place to wander."
        subtitle="Search destinations, save your favourite places and keep all your travel notes in one place."
        bgImage={heroImage || "https://images.unsplash.com/photo-1684325492820-63eae5bb6dd3?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"}
      /> 

      <section>
        <div className={styles.heading_link}>
          <h3>Popular Categories</h3>
          <Link to="/destinations" className={styles.link}>View All <ArrowRight/></Link>
        </div>

       <div className={styles.categories}>
        {categories.map((category) => {
          {/*Cannot directly render Lucid Icons, as they're components. Var needs to be uppercase */}
          const Icon = category.icon;

          return (
            <button
              key={category.value}
              onClick={() => setSelectedCategory(category.value)}
              className={getPillClass(category.value)}
            >
              <Icon />
              {category.label}
            </button>
          );
        })}
      </div>

      </section>

      <section>
        <div>
          <h3>Top destinations</h3>
          <p>Discover some of the world’s most-loved places and find inspiration for your next adventure.</p>
        </div>
        <Container>
          {
            topDestinations.map((d)=>(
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

export default Home
