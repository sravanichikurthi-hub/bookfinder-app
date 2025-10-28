import { Book } from '../types';
import { BookCard } from './BookCard';
import { LoadingSpinner } from './LoadingSpinner';
import { Pagination } from './Pagination';

interface BookListProps {
  books: Book[];
  loading: boolean;
  error: string | null;
  onBookSelect: (book: Book) => void;
  onToggleFavorite: (book: Book) => void;
  isFavorite: (bookKey: string) => boolean;
  currentPage: number;
  totalResults: number;
  onPageChange: (page: number) => void;
}

export function BookList({
  books,
  loading,
  error,
  onBookSelect,
  onToggleFavorite,
  isFavorite,
  currentPage,
  totalResults,
  onPageChange,
}: BookListProps) {
  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
        <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-6 h-6 text-red-600"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-red-900 mb-2">
          Search Error
        </h3>
        <p className="text-red-700">{error}</p>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            className="w-12 h-12 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No books found
        </h3>
        <p className="text-gray-600">
          Try adjusting your search terms or filters to find more books.
        </p>
      </div>
    );
  }

  const totalPages = Math.ceil(totalResults / 20);

  return (
    <div className="space-y-6">
      {/* Results summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing {books.length} of {totalResults.toLocaleString()} results
        </p>
      </div>

      {/* Book list */}
      <div className="space-y-4">
        {books.map((book) => (
          <BookCard
            key={book.key}
            book={book}
            onSelect={onBookSelect}
            onToggleFavorite={onToggleFavorite}
            isFavorite={isFavorite(book.key)}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}
    </div>
  );
}