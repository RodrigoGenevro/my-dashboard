import { useState } from 'react';
import { Link } from 'react-router-dom';

import Panel from '../components/Panel.jsx';
import ListItem from '../components/ListItem.jsx';
import { useMovies } from '../context/MoviesContext.js';

function sortMovies(movies, sortOrder) {
  if (sortOrder === 'original') {
    return movies;
  }

  return [...movies].sort((first, second) => {
    let comparison = 0;

    if (sortOrder === 'title') {
      comparison = first.title.localeCompare(second.title, 'pt-BR');
    } else if (sortOrder === 'year-newest') {
      comparison = second.year - first.year;
    } else if (sortOrder === 'year-oldest') {
      comparison = first.year - second.year;
    } else if (sortOrder === 'duration-longest') {
      comparison = second.minutes - first.minutes;
    } else if (sortOrder === 'duration-shortest') {
      comparison = first.minutes - second.minutes;
    }

    return comparison || first.title.localeCompare(second.title, 'pt-BR');
  });
}

function LibraryPage() {
  const { movies, deleteMovie, resetMovies, updateMovie } = useMovies();

  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [sortOrder, setSortOrder] = useState('original');
  const [activeList, setActiveList] = useState('catalog');

  const [catalogPage, setCatalogPage] = useState(1);
  const [myListPage, setMyListPage] = useState(1);

  const moviesPerPage = 5;

  const filterOptions = [
    { id: 'all', label: 'Todos' },
    { id: 'unwatched', label: 'Para assistir' },
    { id: 'watched', label: 'Assistidos' },
    { id: 'favorites', label: 'Favoritos', icon: '⭐' },
  ];

  // Pesquisa e filtros
  const searchTerm = search.trim().toLowerCase();

  const catalogMovies = movies.filter((movie) => {
    const matchesSearch =
      movie.title.toLowerCase().includes(searchTerm) ||
      movie.genre.toLowerCase().includes(searchTerm);

    if (statusFilter === 'watched') {
      return movie.isWatched && matchesSearch;
    }

    if (statusFilter === 'unwatched') {
      return !movie.isWatched && matchesSearch;
    }

    if (statusFilter === 'favorites') {
      return movie.isFavorite && matchesSearch;
    }

    return matchesSearch;
  });

  const sortedCatalogMovies = sortMovies(catalogMovies, sortOrder);

  // Minha lista
  const myListMovies = movies.filter((movie) => movie.inMyList);
  const myMovies = sortedCatalogMovies.filter((movie) => movie.inMyList);

  // Paginação do catálogo
  const catalogTotalPages = Math.ceil(
    sortedCatalogMovies.length / moviesPerPage,
  );

  const catalogStart = (catalogPage - 1) * moviesPerPage;

  const visibleCatalogMovies = sortedCatalogMovies.slice(
    catalogStart,
    catalogStart + moviesPerPage,
  );

  // Paginação da minha lista
  const myListTotalPages = Math.ceil(myMovies.length / moviesPerPage);

  const myListStart = (myListPage - 1) * moviesPerPage;

  const visibleMyMovies = myMovies.slice(
    myListStart,
    myListStart + moviesPerPage,
  );

  function handleSearch(event) {
    setSearch(event.target.value);
    setCatalogPage(1);
    setMyListPage(1);
  }

  function handleFilter(filter) {
    setStatusFilter(filter);
    setCatalogPage(1);
    setMyListPage(1);
  }

  function handleSort(event) {
    setSortOrder(event.target.value);
    setCatalogPage(1);
    setMyListPage(1);
  }

  function handleActiveList(list) {
    setActiveList(list);

    if (list === 'catalog') {
      setCatalogPage(1);
    } else {
      setMyListPage(1);
    }
  }

  function handleToggleWatched(movie) {
    updateMovie(movie.id, { isWatched: !movie.isWatched });
    setCatalogPage(1);
    setMyListPage(1);
  }

  function handleDelete(movie) {
    if (window.confirm(`Excluir "${movie.title}"? Essa ação não tem volta.`)) {
      deleteMovie(movie.id);
    }
  }

  // Restaura os filmes originais
  function handleResetMovies() {
    const confirmed = window.confirm(
      'Tem certeza que deseja restaurar os filmes originais? Todas as alterações serão perdidas.',
    );

    if (!confirmed) return;

    resetMovies();

    // Reseta os filtros e a paginação
    setStatusFilter('all');
    setSearch('');
    setSortOrder('original');
    setActiveList('catalog');
    setCatalogPage(1);
    setMyListPage(1);
  }

  const currentMovies =
    activeList === 'catalog' ? visibleCatalogMovies : visibleMyMovies;

  const currentPage = activeList === 'catalog' ? catalogPage : myListPage;

  const totalPages =
    activeList === 'catalog' ? catalogTotalPages : myListTotalPages;

  const totalResults =
    activeList === 'catalog' ? catalogMovies.length : myMovies.length;

  function changePage(page) {
    if (activeList === 'catalog') {
      setCatalogPage(page);
    } else {
      setMyListPage(page);
    }
  }

  return (
    <Panel
      id="library"
      title="Biblioteca de filmes"
      className="md:col-span-2 xl:row-span-3"
    >
      {/* Navegação entre catálogo e minha lista */}
      <div className="flex flex-wrap gap-2 border-b border-border pb-4">
        <button
          type="button"
          onClick={() => handleActiveList('catalog')}
          className={`min-h-11 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeList === 'catalog'
              ? 'bg-primary text-background hover:opacity-90'
              : 'border border-border text-muted hover:text-foreground'
          }`}
        >
          <span aria-hidden="true">🎬</span> Catálogo de filmes
        </button>

        <button
          type="button"
          onClick={() => handleActiveList('myList')}
          className={`min-h-11 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeList === 'myList'
              ? 'bg-primary text-background hover:opacity-90'
              : 'border border-border text-muted hover:text-foreground'
          }`}
        >
          <span aria-hidden="true">🍿</span> Minha lista
        </button>
      </div>

      {/* Campo de pesquisa */}
      <div className="grid gap-3 py-4 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-end">
        <div>
          <label htmlFor="movie-search" className="sr-only">
            Buscar filmes por nome ou gênero
          </label>
          <input
            id="movie-search"
            type="text"
            value={search}
            onChange={handleSearch}
            placeholder="Pesquisar por filme ou gênero..."
            className="min-h-11 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm focus:border-primary"
          />
        </div>
        <div>
          <label
            htmlFor="movie-sort"
            className="block text-sm font-semibold text-muted"
          >
            Ordenar por
          </label>
          <select
            id="movie-sort"
            value={sortOrder}
            onChange={handleSort}
            className="mt-1 min-h-11 w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm focus:border-primary"
          >
            <option value="original">Ordem original</option>
            <option value="title">Título (A–Z)</option>
            <option value="year-newest">Ano (mais recente)</option>
            <option value="year-oldest">Ano (mais antigo)</option>
            <option value="duration-longest">Duração (maior)</option>
            <option value="duration-shortest">Duração (menor)</option>
          </select>
        </div>
      </div>

      {/* Filtros */}
      <div className="flex flex-wrap gap-2">
        {filterOptions.map((filter) => (
          <button
            key={filter.id}
            type="button"
            onClick={() => handleFilter(filter.id)}
            aria-pressed={statusFilter === filter.id}
            className={`min-h-11 rounded-lg px-3 py-2 text-sm transition ${
              statusFilter === filter.id
                ? 'bg-primary text-background hover:opacity-90'
                : 'border border-border text-muted hover:text-foreground'
            }`}
          >
            {filter.icon && <span aria-hidden="true">{filter.icon} </span>}
            {filter.label}
          </button>
        ))}
      </div>

      <p className="mt-3 text-sm text-muted" aria-live="polite">
        {totalResults} de {movies.length} filmes
      </p>

      {/* Lista de filmes */}
      <div className="mt-4">
        {currentMovies.length > 0 ? (
          <ul>
            {currentMovies.map((movie) => (
              <ListItem
                key={movie.id}
                id={movie.id}
                title={movie.title}
                year={movie.year}
                minutes={movie.minutes}
                genre={movie.genre}
                isWatched={movie.isWatched}
                isFavorite={movie.isFavorite}
                onToggleWatched={() => handleToggleWatched(movie)}
                onDelete={() => handleDelete(movie)}
              />
            ))}
          </ul>
        ) : (activeList === 'catalog' && movies.length === 0) ||
          (activeList === 'myList' && myListMovies.length === 0) ? (
          <p className="py-8 text-center text-sm text-muted">
            {activeList === 'myList'
              ? 'Sua lista está vazia. '
              : 'Seu catálogo está vazio. '}
            <Link to="/novo" className="font-bold text-primary hover:underline">
              Cadastrar o primeiro filme
            </Link>
          </p>
        ) : (
          <p className="py-8 text-center text-sm text-muted">
            Nenhum filme encontrado com essa busca.
          </p>
        )}
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
          <p className="text-sm text-muted">
            Página {currentPage} de {totalPages}
            {' · '}
            {totalResults} filmes
          </p>

          <div className="flex gap-2">
            <button
              onClick={() => changePage(currentPage - 1)}
              disabled={currentPage === 1}
              className="min-h-11 rounded-lg border border-border px-3 py-2 text-sm transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground"
            >
              Anterior
            </button>

            <button
              onClick={() => changePage(currentPage + 1)}
              disabled={currentPage === totalPages}
              className="min-h-11 rounded-lg border border-border px-3 py-2 text-sm transition hover:border-primary hover:text-primary disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:border-border disabled:hover:text-foreground"
            >
              Próxima
            </button>
          </div>
        </div>
      )}

      {/* Restaurar filmes originais */}
      <div className="mt-6 border-t border-border pt-4">
        <button
          type="button"
          onClick={handleResetMovies}
          className="min-h-11 rounded-lg border border-danger px-4 py-2 text-sm font-semibold text-danger transition hover:bg-danger hover:text-background"
        >
          Restaurar filmes originais
        </button>
      </div>
    </Panel>
  );
}

export default LibraryPage;
