import { useState } from 'react';
import { useDestinations } from "../context/DestinationsContext";
import { MapPin } from 'lucide-react';
import styles from './SearchForm.module.css';

function SearchForm() {
  const { searchDestinations } = useDestinations();

  //state to store search input
  const [searchInput, setSearchInput] = useState("");

  async function handleSearch(e) {
    e.preventDefault();

    try {
      await searchDestinations(searchInput.trim())
    } catch(err) {
      console.log(err)
    }
  }

  return (
    
    <form
      className={styles.searchForm}
      onSubmit={handleSearch}
    >
      <MapPin size={32} />

      <input
        type="text"
        placeholder="Where to next?"
        aria-label="Search destinations"
        value={searchInput}
        onChange={(e) => setSearchInput(e.target.value)}
      />

      <button type="submit">
        Explore
      </button>
    </form>
  );
}

export default SearchForm;