import { Book } from '../types';
import { bookService } from '../services/bookService';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  onToggleFavorite: (book: Book) => void;
  isFavorite: boolean;
}

export function BookCard({ book, onSelect, onToggleFavorite, isFavorite }: BookCardProps) {
  const coverUrl = book.cover_i 
    ? bookService.getCoverUrl(book.cover_i, 'M')
    : null;

  return (
    <div className="card p-4 cursor-pointer group" onClick={() => onSelect(book)}>
      <div className="flex space-x-4">
        {/* Book Cover */}
        <div className="flex-shrink-0">
          {coverUrl ? (
            <img
              src={coverUrl}
              alt={book.title}
              className="w-16 h-24 object-cover rounded shadow-sm"
              loading="lazy"
            />
          ) : (
            <div className="w-16 h-24 bg-gray-200 rounded shadow-sm flex items-center justify-center">
              <svg
                className="w-8 h-8 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Book Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-gray-900 group-hover:text-primary-600 transition-colors line-clamp-2">
                {book.title}
              </h3>
              {book.author_name && book.author_name.length > 0 && (
                <p className="text-sm text-gray-600 mt-1">
                  by {book.author_name.slice(0, 2).join(', ')}
                  {book.author_name.length > 2 && ` and ${book.author_name.length - 2} others`}
                </p>
              )}
            </div>
            
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleFavorite(book);
              }}
              className={`p-2 rounded-full transition-colors ${
                isFavorite
                  ? 'text-red-600 hover:bg-red-50'
                  : 'text-gray-400 hover:text-red-600 hover:bg-red-50'
              }`}
              title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
            >
              <svg
                className="w-5 h-5"
                fill={isFavorite ? 'currentColor' : 'none'}
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>

          {/* Book Details */}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            {book.first_publish_year && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                {book.first_publish_year}
              </span>
            )}
            
            {book.ratings_average && (
              <span className="flex items-center">
                <svg className="w-4 h-4 mr-1 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                {book.ratings_average.toFixed(1)}
                {book.ratings_count && (
                  <span className="ml-1">({book.ratings_count})</span>
                )}
              </span>
            )}
            
            {book.edition_count && book.edition_count > 1 && (
              <span>
                {book.edition_count} editions
              </span>
            )}
          </div>

          {/* Subjects */}
          {book.subject && book.subject.length > 0 && (
            <div className="mt-3">
              <div className="flex flex-wrap gap-1">
                {book.subject.slice(0, 3).map((subject, index) => (
                  <span
                    key={index}
                    className="inline-block px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                  >
                    {subject}
                  </span>
                ))}
                {book.subject.length > 3 && (
                  <span className="inline-block px-2 py-1 text-xs text-gray-500">
                    +{book.subject.length - 3} more
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}