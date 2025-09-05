import React, { useEffect, useState } from 'react';
import Search from './Components/Search.jsx';

const API_BASE_URL = 'https://api.themoviedb.org/3';

const API_KEY = import.meta.env.VITE_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`,
  }
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const [errorMessage, setErrorMessage] = useState('');

  const fetchMovies = async () => {
    try{
      const endpoint = `${API_BASE_URL}/discover/movie?sort_by=popularity.desc`;

      const response = await fetch(endpoint, API_OPTIONS);

      if(!response.ok){
        throw new Error('Could not find movie data');
      }
      const data = await response.json();

      if (data.Response == "False"){
        setErrorMessage(data.Error || 'Failed to fetch movies');
      }
    } catch (error){
      console.error(`Error fetching movies ${error}`);
      setErrorMessage('Error fetching movies please try again.');
    }
  }

  useEffect(() => {
  fetchMovies();
  }, [])

  return (
    <main>
      <div className="pattern bg-indigo-950"/>

      <div className="wrapper">
        <header>
          <img src="./src/assets/hero.png" alt="Hero Banner" />
          <h1 className="text-center text-3xl font-bold">Search For <span className="text-gradient">Movies</span> You Enjoy</h1>

        <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>
        <section className="all-movies">
          <h2>All movies</h2>

          {errorMessage && <p className="text-red-600">{errorMessage}</p>}
        </section>
      </div>
    </main>
  );
};

export default App;