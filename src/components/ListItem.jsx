import { Link } from 'react-router-dom';

import StatusBadge from './StatusBadge.jsx';

function ListItem({
  id,
  title,
  year,
  minutes,
  genre,
  isWatched,
  isFavorite,
  onToggleWatched,
  onDelete,
}) {
  return (
    <li className="flex flex-wrap items-start justify-between gap-3 border-b border-border py-3 sm:flex-nowrap sm:items-center">
      <div className="min-w-0">
        <p className="font-bold">{title}</p>
        <p className="text-sm text-muted">
          {year} · {minutes} min · {genre}
        </p>
      </div>

      <div className="flex shrink-0 flex-wrap items-center justify-end gap-2">
        <div className="flex w-28 justify-center">
          {onToggleWatched ? (
            <button
              type="button"
              onClick={onToggleWatched}
              aria-pressed={isWatched}
              aria-label={`${isWatched ? 'Marcar como não assistido' : 'Marcar como assistido'}: ${title}`}
              className="inline-flex min-h-11 w-full items-center justify-center rounded-full transition hover:opacity-90"
            >
              <StatusBadge
                label={isWatched ? 'Assistido' : 'Não assistido'}
                isActive={isWatched}
              />
            </button>
          ) : (
            <StatusBadge
              label={isWatched ? 'Assistido' : 'Não assistido'}
              isActive={isWatched}
            />
          )}
        </div>

        <div className="flex w-5 justify-center">
          {isFavorite && (
            <span title="Favorito" aria-label="Favorito">
              ⭐
            </span>
          )}
        </div>

        {onDelete && (
          <div className="flex items-center gap-1 border-l border-border pl-2">
            <Link
              to={`/editar/${id}`}
              aria-label={`Editar ${title}`}
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-primary hover:underline"
            >
              Editar
            </Link>
            <button
              type="button"
              onClick={onDelete}
              aria-label={`Excluir ${title}`}
              className="inline-flex min-h-11 items-center rounded-lg px-2 text-sm font-bold text-danger hover:underline"
            >
              Excluir
            </button>
          </div>
        )}
      </div>
    </li>
  );
}

export default ListItem;
