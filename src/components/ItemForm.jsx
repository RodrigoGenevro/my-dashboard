import { useState } from 'react';
import { Link } from 'react-router-dom';

const inputClass =
  'mt-1 min-h-11 w-full rounded-lg border bg-background px-3 py-2 focus:border-primary';

function ItemForm({ onSave, initialValues, submitLabel = 'Salvar' }) {
  const [title, setTitle] = useState(initialValues?.title ?? '');
  const [genre, setGenre] = useState(initialValues?.genre ?? '');
  const [year, setYear] = useState(
    initialValues ? String(initialValues.year) : '',
  );
  const [minutes, setMinutes] = useState(
    initialValues ? String(initialValues.minutes ?? '') : '',
  );
  const [isWatched, setIsWatched] = useState(initialValues?.isWatched ?? false);
  const [isFavorite, setIsFavorite] = useState(
    initialValues?.isFavorite ?? false,
  );
  const [inMyList, setInMyList] = useState(initialValues?.inMyList ?? true);

  const [errors, setErrors] = useState(
    /** @type {{ title?: string, genre?: string, year?: string, minutes?: string }} */ ({}),
  );
  function validate() {
    const newErrors = {};

    if (title.trim() === '') {
      newErrors.title = 'Informe o título do filme.';
    } else if (title.trim().length < 2) {
      newErrors.title = 'O título precisa ter pelo menos 2 caracteres.';
    }

    if (genre.trim() === '') {
      newErrors.genre = 'Informe o gênero do filme.';
    } else if (genre.trim().length < 2) {
      newErrors.genre = 'O gênero precisa ter pelo menos 2 caracteres.';
    }

    if (year === '') {
      newErrors.year = 'Informe o ano de lançamento.';
    } else if (!Number.isInteger(Number(year)) || Number(year) < 0) {
      newErrors.year = 'Informe um ano inteiro válido e não negativo.';
    }

    if (minutes === '') {
      newErrors.minutes = 'Informe a duração do filme em minutos.';
    } else if (!Number.isInteger(Number(minutes)) || Number(minutes) < 1) {
      newErrors.minutes =
        'Informe uma duração em minutos, em número inteiro maior que zero.';
    }

    return newErrors;
  }

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    onSave({
      title: title.trim(),
      genre: genre.trim(),
      year: Number(year),
      minutes: Number(minutes),
      isWatched,
      isFavorite,
      inMyList,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 md:max-w-xl">
      <div>
        <label htmlFor="movie-title" className="font-bold">
          Título do filme
        </label>

        <input
          id="movie-title"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          aria-invalid={Boolean(errors.title)}
          aria-describedby={errors.title ? 'movie-title-error' : undefined}
          className={`${inputClass} ${errors.title ? 'border-danger' : 'border-border'}`}
        />

        {errors.title && (
          <p id="movie-title-error" className="mt-1 text-sm text-danger">
            {errors.title}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="movie-genre" className="font-bold">
          Gênero
        </label>

        <input
          id="movie-genre"
          type="text"
          value={genre}
          onChange={(event) => setGenre(event.target.value)}
          placeholder="Ex.: Drama / Suspense"
          aria-invalid={Boolean(errors.genre)}
          aria-describedby={errors.genre ? 'movie-genre-error' : undefined}
          className={`${inputClass} ${errors.genre ? 'border-danger' : 'border-border'}`}
        />

        {errors.genre && (
          <p id="movie-genre-error" className="mt-1 text-sm text-danger">
            {errors.genre}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="movie-year" className="font-bold">
          Ano de lançamento
        </label>

        <input
          id="movie-year"
          type="number"
          min="0"
          step="1"
          value={year}
          onChange={(event) => setYear(event.target.value)}
          aria-invalid={Boolean(errors.year)}
          aria-describedby={errors.year ? 'movie-year-error' : undefined}
          className={`${inputClass} ${errors.year ? 'border-danger' : 'border-border'}`}
        />

        {errors.year && (
          <p id="movie-year-error" className="mt-1 text-sm text-danger">
            {errors.year}
          </p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <input
          id="movie-watched"
          type="checkbox"
          checked={isWatched}
          onChange={(event) => setIsWatched(event.target.checked)}
          className="size-5 accent-primary"
        />

        <label htmlFor="movie-watched">Já assisti a este filme</label>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="movie-favorite"
          type="checkbox"
          checked={isFavorite}
          onChange={(event) => setIsFavorite(event.target.checked)}
          className="size-5 accent-primary"
        />

        <label htmlFor="movie-favorite">Marcar como favorito</label>
      </div>

      <div className="flex items-center gap-2">
        <input
          id="movie-in-list"
          type="checkbox"
          checked={inMyList}
          onChange={(event) => setInMyList(event.target.checked)}
          className="size-5 accent-primary"
        />

        <label htmlFor="movie-in-list">Adicionar à minha lista</label>
      </div>

      <div>
        <label htmlFor="movie-minutes" className="font-bold">
          Duração (minutos)
        </label>

        <input
          id="movie-minutes"
          type="number"
          min="1"
          step="1"
          value={minutes}
          onChange={(event) => setMinutes(event.target.value)}
          aria-invalid={Boolean(errors.minutes)}
          aria-describedby={errors.minutes ? 'movie-minutes-error' : undefined}
          className={`${inputClass} ${errors.minutes ? 'border-danger' : 'border-border'}`}
        />

        {errors.minutes && (
          <p id="movie-minutes-error" className="mt-1 text-sm text-danger">
            {errors.minutes}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 font-bold text-background hover:opacity-90"
        >
          {submitLabel}
        </button>

        <Link
          to="/lista"
          className="inline-flex min-h-11 items-center rounded-lg px-2 text-muted hover:text-primary"
        >
          Cancelar
        </Link>
      </div>
    </form>
  );
}

export default ItemForm;
