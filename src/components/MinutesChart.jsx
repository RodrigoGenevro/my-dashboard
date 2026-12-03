function MinutesChart({ items }) {
  if (items.length === 0) {
    return <p className="text-muted">Nenhum filme para mostrar no gráfico.</p>;
  }

  const sortedItems = [...items].sort((a, b) => b.minutes - a.minutes);
  const maxMinutes = sortedItems[0].minutes;

  return (
    <ul className="grid gap-3">
      {sortedItems.map((movie) => {
        const percent = maxMinutes > 0 ? (movie.minutes / maxMinutes) * 100 : 0;

        return (
          <li key={movie.id}>
            <div className="flex justify-between gap-2 text-sm">
              <span className="min-w-0 flex-1 truncate">{movie.title}</span>
              <span className="shrink-0 font-bold">{movie.minutes} min</span>
            </div>
            <div
              className="mt-1 h-3 rounded-full bg-background"
              aria-hidden="true"
            >
              <div
                className="h-3 rounded-full bg-primary"
                style={{ width: `${percent}%` }}
              />
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default MinutesChart;
