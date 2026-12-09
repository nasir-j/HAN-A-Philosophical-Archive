import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { ArchiveProvider } from './context/ArchiveContext';
import { AboutPage } from './pages/AboutPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { BookDetailPage } from './pages/BookDetailPage';
import { BooksPage } from './pages/BooksPage';
import { ConceptDetailPage } from './pages/ConceptDetailPage';
import { ConceptsPage } from './pages/ConceptsPage';
import { HomePage } from './pages/HomePage';
import { InfluencesPage } from './pages/InfluencesPage';
import { ScholarDetailPage } from './pages/ScholarDetailPage';

export function App() {
  return (
    <ArchiveProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/books/:id" element={<BookDetailPage />} />
            <Route path="/concepts" element={<ConceptsPage />} />
            <Route path="/concepts/:id" element={<ConceptDetailPage />} />
            <Route path="/influences" element={<InfluencesPage />} />
            <Route path="/influences/:id" element={<ScholarDetailPage />} />
            <Route path="/articles" element={<ArticlesPage />} />
            <Route path="/about" element={<AboutPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </ArchiveProvider>
  );
}

export default App;
