import { useNavigate, useParams } from 'react-router-dom';

import ItemForm from '../components/ItemForm.jsx';
import Panel from '../components/Panel.jsx';
import { useMovies } from '../context/MoviesContext.js';
import NotFoundPage from './NotFoundPage.jsx';

function EditItemPage() {
  const { id } = useParams();
  const { movies, updateMovie } = useMovies();
  const navigate = useNavigate();

  const movie = movies.find((item) => item.id === id);

  if (!movie) {
    return <NotFoundPage />;
  }

  function handleSave(values) {
    updateMovie(movie.id, values);
    navigate('/lista');
  }

  return (
    <Panel
      id="edit-item"
      title="Editar filme"
      className="md:col-span-2 xl:row-span-3"
    >
      <ItemForm
        key={movie.id}
        initialValues={movie}
        submitLabel="Salvar alterações"
        onSave={handleSave}
      />
    </Panel>
  );
}

export default EditItemPage;
