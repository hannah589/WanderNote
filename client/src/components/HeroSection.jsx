import { useState } from 'react';
import styles from './HeroSection.module.css';
import SearchForm from './SearchForm';
import SearchResultsList from './SearchResultsList';


function HeroSection({ title, subtitle, bgImage }) {
  const [results, setResults] = useState([])

  return (
    <>
      <div 
        className={styles.bg}
        style={{backgroundImage: `url(${bgImage})`}}
      >
        <div className={styles.content}>
          <h1>{title}</h1>
          <p>{subtitle}</p>
          <div>
            <SearchForm />
            <SearchResultsList results={results}/>
          </div>
        </div>
      </div>
    </>
  );
}

export default HeroSection;