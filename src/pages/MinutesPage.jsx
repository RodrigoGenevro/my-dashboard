import MinutesChart from '../components/MinutesChart.jsx';
import Panel from '../components/Panel.jsx';
import { useMovies } from '../context/MoviesContext.js';

function MinutesPage() {
  const { movies } = useMovies();

  return (
    <Panel
      id="minutes-chart"
      title="Minutos por filme"
      className="md:col-span-2 xl:col-start-2"
    >
      <MinutesChart items={movies} />
    </Panel>
  );
}

export default MinutesPage;
