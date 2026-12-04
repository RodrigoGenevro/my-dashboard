import { Link } from 'react-router-dom';

import SummaryCard from '../components/SummaryCard.jsx';
import Panel from '../components/Panel.jsx';
import InfoRow from '../components/InfoRow.jsx';
import StatusBadge from '../components/StatusBadge.jsx';
import DetailsToggle from '../components/DetailsToggle.jsx';
import ListItem from '../components/ListItem.jsx';
import { useMovies } from '../context/MoviesContext.js';

function formatDuration(minutes) {
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (hours === 0) {
    return `${minutes} min`;
  }

  if (remainingMinutes === 0) {
    return `${hours} h`;
  }

  return `${hours} h ${remainingMinutes} min`;
}

function DashboardPage() {
  const { movies, updateMovie } = useMovies();
  const totalMovies = movies.length;

  const runtimeStats = movies.reduce(
    (stats, movie) => ({
      total: stats.total + movie.minutes,
      longest:
        stats.longest === null
          ? movie.minutes
          : Math.max(stats.longest, movie.minutes),
      shortest:
        stats.shortest === null
          ? movie.minutes
          : Math.min(stats.shortest, movie.minutes),
    }),
    { total: 0, longest: null, shortest: null },
  );

  const averageRuntime = totalMovies
    ? Math.round(runtimeStats.total / totalMovies)
    : 0;

  const watchedCount = movies.filter((movie) => movie.isWatched).length;

  const favoritesCount = movies.filter((movie) => movie.isFavorite).length;

  const unwatchedCount = totalMovies - watchedCount;

  const summaryCards = [
    {
      id: 'films',
      title: 'Filmes',
      value: totalMovies,
      icon: '🎥',
    },
    {
      id: 'watched',
      title: 'Assistidos',
      value: watchedCount,
      icon: '🍿',
    },
    {
      id: 'favorites',
      title: 'Filmes favoritos',
      value: favoritesCount,
      icon: '🏆',
      isHighlighted: true,
    },
    {
      id: 'unwatched',
      title: 'Para assistir',
      value: unwatchedCount,
      icon: '🎬',
    },
  ];

  const featuredMovie = movies.find((movie) => movie.id === 'o-livro-de-eli');
  const firstMovies = movies.slice(0, 3);

  return (
    <>
      {/* Resumo */}
      <Panel
        id="summary"
        title="Resumo da biblioteca"
        className="md:col-span-2"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {summaryCards.map((card) => (
            <SummaryCard
              key={card.id}
              title={card.title}
              value={card.value}
              icon={card.icon}
              isHighlighted={card.isHighlighted}
            />
          ))}
        </div>
      </Panel>

      {/* Filme em destaque */}
      <Panel id="highlight" title="Filme em destaque" className="md:col-span-2">
        {featuredMovie && (
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-heading text-xl font-bold">
                {featuredMovie.title}
              </h3>

              {featuredMovie.isWatched && (
                <StatusBadge label="Assistido" isActive />
              )}

              {featuredMovie.isFavorite && (
                <span role="img" aria-label="Favorito">
                  ⭐
                </span>
              )}
            </div>

            <p className="text-sm text-muted">
              {featuredMovie.year} · {featuredMovie.genre}
            </p>

            <p className="text-sm leading-relaxed text-muted">
              Um viajante atravessa um mundo devastado, protegendo um livro que
              pode guardar a chave para o futuro da humanidade.
            </p>

            <DetailsToggle>
              <p>
                <strong>Diretor:</strong> Albert Hughes e Allen Hughes
              </p>
              <p>
                <strong>Elenco:</strong> Denzel Washington, Gary Oldman e Mila
                Kunis
              </p>
              <p>
                <strong>Idioma original:</strong> Inglês
              </p>
              <p>
                <strong>Nota no IMDb:</strong> 6,8/10
              </p>
            </DetailsToggle>
          </div>
        )}
      </Panel>

      {/* Prévia da biblioteca */}
      <Panel id="list" title="Biblioteca de filmes" className="xl:min-h-80">
        {firstMovies.length === 0 ? (
          <p className="text-muted">Nenhum filme cadastrado.</p>
        ) : (
          <ul>
            {firstMovies.map((movie) => (
              <ListItem
                key={movie.id}
                title={movie.title}
                year={movie.year}
                minutes={movie.minutes}
                genre={movie.genre}
                isWatched={movie.isWatched}
                isFavorite={movie.isFavorite}
                onToggleWatched={() =>
                  updateMovie(movie.id, { isWatched: !movie.isWatched })
                }
              />
            ))}
          </ul>
        )}

        <Link
          to="/lista"
          className="mt-4 inline-flex min-h-11 items-center rounded-lg px-2 font-bold text-primary hover:underline"
        >
          Ver todos os {movies.length} filmes →
        </Link>
      </Panel>

      {/* Estatísticas */}
      <Panel id="chart" title="Estatísticas" className="xl:min-h-80">
        {totalMovies === 0 ? (
          <p className="text-muted">
            Cadastre filmes para ver as estatísticas.
          </p>
        ) : (
          <div className="flex flex-col gap-3">
            <InfoRow
              label="Duração total"
              value={formatDuration(runtimeStats.total)}
            />
            <InfoRow
              label="Média por filme"
              value={formatDuration(averageRuntime)}
            />
            <InfoRow
              label="Maior duração"
              value={formatDuration(runtimeStats.longest)}
            />
            <InfoRow
              label="Menor duração"
              value={formatDuration(runtimeStats.shortest)}
            />
          </div>
        )}
      </Panel>
    </>
  );
}

export default DashboardPage;
