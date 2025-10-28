import React, { useState, useMemo } from 'react';
import { SearchBar } from './components/SearchBar';
import { BookList } from './components/BookList';
import { BookDetails } from './components/BookDetails';
import { FavoritesList } from './components/FavoritesList';
import { Header } from './components/Header';
import { ErrorBoundary } from './components/ErrorBoundary';
import { useDebounce } from './hooks/useDebounce';
import { useFavorites } from './hooks/useFavorites';
import { bookService } from './services/bookService';
import { Book, SearchFilters, SortOption } from './types';

function App() {
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'search' | 'favorites'>('search');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>('relevance');
  
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    searchTerm: '',
    searchType: 'title',
  });

  const debouncedSearchTerm = useDebounce(searchFilters.searchTerm, 300);
  const { favorites, addToFavorites, removeFromFavorites, isFavorite, updateFavoriteNotes } = useFavorites();

  // Load popular/trending books on initial load or when no search term
  React.useEffect(() => {
    const loadPopularBooks = async () => {
      try {
        setLoading(true);
        const response = await bookService.getPopularBooks('fiction', currentPage, 20);
        setBooks(response.docs);
        setTotalResults(response.numFound || response.num_found);
      } catch (err) {
        setError('Failed to load popular books');
      } finally {
        setLoading(false);
      }
    };

    if (!debouncedSearchTerm) {
      loadPopularBooks();
    }
  }, [debouncedSearchTerm, currentPage]);

  // Search books when search term or page changes
  React.useEffect(() => {
    const searchBooks = async () => {
      if (!debouncedSearchTerm.trim()) return;

      try {
        setLoading(true);
        setError(null);
        const response = await bookService.searchBooks(
          { ...searchFilters, searchTerm: debouncedSearchTerm },
          currentPage,
          20
        );
        setBooks(response.docs);
        setTotalResults(response.numFound || response.num_found);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to search books');
        setBooks([]);
      } finally {
        setLoading(false);
      }
    };

    searchBooks();
  }, [debouncedSearchTerm, searchFilters.searchType, searchFilters.language, searchFilters.yearFrom, searchFilters.yearTo, searchFilters.hasAvailableBook, currentPage]);

  // Sort books
  const sortedBooks = useMemo(() => {
    if (!books.length) return [];
    
    const sorted = [...books];
    switch (sortBy) {
      case 'title':
        return sorted.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      case 'author':
        return sorted.sort((a, b) => {
          const authorA = a.author_name?.[0] || '';
          const authorB = b.author_name?.[0] || '';
          return authorA.localeCompare(authorB);
        });
      case 'year':
        return sorted.sort((a, b) => (b.first_publish_year || 0) - (a.first_publish_year || 0));
      case 'rating':
        return sorted.sort((a, b) => (b.ratings_average || 0) - (a.ratings_average || 0));
      default:
        return sorted;
    }
  }, [books, sortBy]);

  const handleSearchChange = (filters: SearchFilters) => {
    setSearchFilters(filters);
    setCurrentPage(1);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handleBookSelect = (book: Book) => {
    setSelectedBook(book);
  };

  const handleBookClose = () => {
    setSelectedBook(null);
  };

  const handleToggleFavorite = (book: Book) => {
    if (isFavorite(book.key)) {
      removeFromFavorites(book.key);
    } else {
      addToFavorites(book);
    }
  };

  return (
    <ErrorBoundary>
      <div className="min-h-screen bg-gray-50">
        <Header 
          currentView={currentView}
          onViewChange={setCurrentView}
          favoritesCount={favorites.length}
        />
        
        <main className="container mx-auto px-4 py-8">
          {currentView === 'search' ? (
            <>
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Find Your Next Great Read
                </h1>
                <p className="text-gray-600">
                  Search through millions of books from the Open Library
                </p>
              </div>

              <SearchBar
                searchFilters={searchFilters}
                onSearchChange={handleSearchChange}
                sortBy={sortBy}
                onSortChange={setSortBy}
              />

              <BookList
                books={sortedBooks}
                loading={loading}
                error={error}
                onBookSelect={handleBookSelect}
                onToggleFavorite={handleToggleFavorite}
                isFavorite={isFavorite}
                currentPage={currentPage}
                totalResults={totalResults}
                onPageChange={handlePageChange}
              />
            </>
          ) : (
            <FavoritesList
              favorites={favorites}
              onBookSelect={handleBookSelect}
              onRemoveFavorite={removeFromFavorites}
              onUpdateNotes={updateFavoriteNotes}
            />
          )}
        </main>

        {selectedBook && (
          <BookDetails
            book={selectedBook}
            onClose={handleBookClose}
            onToggleFavorite={handleToggleFavorite}
            isFavorite={isFavorite(selectedBook.key)}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;