import { Route, Routes } from 'react-router-dom';

import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Menu from './components/Menu.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import NewItemPage from './pages/NewItemPage.jsx';
import EditItemPage from './pages/EditItemPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />

      <main className="grid flex-1 grid-cols-1 content-start gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-6 xl:grid-cols-[15rem_1fr_1fr] xl:p-8">
        <Menu />

        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/lista" element={<LibraryPage />} />
          <Route path="/novo" element={<NewItemPage />} />
          <Route path="/editar/:id" element={<EditItemPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;
