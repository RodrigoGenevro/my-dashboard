import { Route, Routes } from 'react-router-dom';

import Footer from './components/Footer.jsx';
import Header from './components/Header.jsx';
import Menu from './components/Menu.jsx';
import ApiPanel from './components/ApiPanel.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import MinutesPage from './pages/MinutesPage.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import NewItemPage from './pages/NewItemPage.jsx';
import EditItemPage from './pages/EditItemPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

function App() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:font-bold focus:text-background"
      >
        Pular para o conteúdo
      </a>
      <Header />

      <main
        id="content"
        className="grid flex-1 grid-cols-1 content-start gap-4 p-4 md:grid-cols-2 md:gap-6 md:p-6 xl:grid-cols-[15rem_1fr_1fr] xl:p-8"
      >
        <Menu />

        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/lista" element={<LibraryPage />} />
          <Route path="/minutos" element={<MinutesPage />} />
          <Route path="/ghibli" element={<ApiPanel />} />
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
