import { useState } from 'react';
import { useDestinations } from "../context/DestinationsContext";
import { MapPin } from 'lucide-react';
import styles from './SearchForm.module.css';

function SearchForm() {
  const { searchDestinations } = useDestinations();

  //state to store what the users types, handles form input  
  const [formInput, setFormInput] = useState("");
  const [results, setResults] = useState([]);

 
  function onChange(e) {
    setFormInput({
      ...formInput,
      [e.target.name]: e.target.value
    });
  }

  async function handleSearch(e) {
    e.preventDefault();

    try {
      await searchDestinations(formInput.trim())
      setResults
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
        value={formInput}
        onChange={onChange}
      />

      <button type="submit">
        Explore
      </button>
    </form>
  );
}

export default SearchForm;