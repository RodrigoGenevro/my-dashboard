import { useEffect, useState } from 'react';

import { MoviesContext } from './MoviesContext.js';
import { initialMovies } from '../data/movies.js';

// Identificador usado para armazenar os filmes no navegador
const STORAGE_KEY = 'my-dashboard:movies';
const initialMinutesById = new Map(
  initialMovies.map((movie) => [movie.id, movie.minutes]),
);

function addMissingMinutes(movie) {
  if (Number.isInteger(movie?.minutes) && movie.minutes >= 0) {
    return movie;
  }

  return {
    ...movie,
    minutes: initialMinutesById.get(movie?.id) ?? 0,
  };
}

// Recupera os filmes salvos no navegador
function getInitialMovies() {
  try {
    const savedMovies = localStorage.getItem(STORAGE_KEY);

    if (savedMovies) {
      const parsedMovies = JSON.parse(savedMovies);

      if (Array.isArray(parsedMovies)) {
        return parsedMovies.map(addMissingMinutes);
      }
    }
  } catch (error) {
    console.error('Erro ao recuperar os filmes:', error);
  }

  return initialMovies;
}

function MoviesProvider({ children }) {
  const [movies, setMovies] = useState(getInitialMovies);

  // Salva os filmes sempre que a lista for alterada
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(movies));
  }, [movies]);

  // Adiciona um novo filme
  function addMovie(newMovie) {
    setMovies((currentMovies) => [...currentMovies, newMovie]);
  }

  function updateMovie(id, changes) {
    setMovies((currentMovies) =>
      currentMovies.map((movie) =>
        movie.id === id ? { ...movie, ...changes } : movie,
      ),
    );
  }

  function deleteMovie(id) {
    setMovies((currentMovies) =>
      currentMovies.filter((movie) => movie.id !== id),
    );
  }

  // Restaura a lista original de filmes
  function resetMovies() {
    setMovies([...initialMovies]);
  }

  return (
    <MoviesContext.Provider
      value={{
        movies,
        addMovie,
        updateMovie,
        deleteMovie,
        resetMovies,
      }}
    >
      {children}
    </MoviesContext.Provider>
  );
}

export default MoviesProvider;
