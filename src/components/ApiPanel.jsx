import { useEffect, useState } from 'react';

import Panel from './Panel.jsx';

const API_URL = import.meta.env.VITE_API_URL;

function ApiPanel() {
  const [films, setFilms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function loadFilms() {
      try {
        if (!API_URL) {
          throw new Error('VITE_API_URL não está configurada');
        }

        const response = await fetch(API_URL, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`a API respondeu com o status ${response.status}`);
        }

        const data = await response.json();

        if (!Array.isArray(data)) {
          throw new Error('a API retornou dados em formato inesperado');
        }

        setFilms(data.slice(0, 5));
      } catch (requestError) {
        if (
          requestError !== null &&
          typeof requestError === 'object' &&
          'name' in requestError &&
          requestError.name === 'AbortError'
        ) {
          return;
        }

        const message =
          requestError instanceof Error
            ? requestError.message
            : 'erro desconhecido';
        setError(`Não foi possível carregar os filmes (${message}).`);
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadFilms();

    return () => controller.abort();
  }, []);

  return (
    <Panel
      id="api"
      title="Filmes do Studio Ghibli"
      className="md:col-span-2 xl:col-start-2"
    >
      {isLoading && (
        <p role="status" className="text-muted">
          Carregando filmes...
        </p>
      )}

      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}

      {!isLoading && !error && films.length === 0 && (
        <p className="text-muted">Nenhum filme encontrado.</p>
      )}

      {films.length > 0 && (
        <ul className="grid gap-3">
          {films.map((film) => (
            <li key={film.id} className="flex items-center gap-3">
              {film.image && (
                <img
                  src={film.image}
                  alt=""
                  width="64"
                  height="96"
                  className="h-24 w-16 shrink-0 rounded-md object-cover"
                />
              )}
              <div>
                <p className="font-bold">{film.title}</p>
                <p className="text-sm text-muted">
                  {film.release_date} · {film.director}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-4 text-xs text-muted">Dados: Studio Ghibli API</p>
    </Panel>
  );
}

export default ApiPanel;
