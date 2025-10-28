import { useState, useEffect } from 'react';
import { Book } from '../types';
import { bookService } from '../services/bookService';

interface BookDetailsProps {
  book: Book;
  onClose: () => void;
  onToggleFavorite: (book: Book) => void;
  isFavorite: boolean;
}

export function BookDetails({ book, onClose, onToggleFavorite, isFavorite }: BookDetailsProps) {
  const [bookDetails, setBookDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchBookDetails = async () => {
      if (!book.key) return;
      
      try {
        setLoading(true);
        const details = await bookService.getBookDetails(book.key);
        setBookDetails(details);
      } catch (error) {
        console.error('Failed to fetch book details:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookDetails();
  }, [book.key]);

  const coverUrl = book.cover_i 
    ? bookService.getCoverUrl(book.cover_i, 'L')
    : null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Book Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Book Cover */}
            <div className="lg:col-span-1">
              {coverUrl ? (
                <img
                  src={coverUrl}
                  alt={book.title}
                  className="w-full max-w-xs mx-auto rounded-lg shadow-md"
                />
              ) : (
                <div className="w-full max-w-xs mx-auto aspect-[3/4] bg-gray-200 rounded-lg shadow-md flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-gray-400"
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

              {/* Action Buttons */}
              <div className="mt-6 space-y-3">
                <button
                  onClick={() => onToggleFavorite(book)}
                  className={`w-full btn flex items-center justify-center space-x-2 ${
                    isFavorite ? 'btn-secondary' : 'btn-primary'
                  }`}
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
                  <span>{isFavorite ? 'Remove from Favorites' : 'Add to Favorites'}</span>
                </button>
                
                <a
                  href={bookService.getWorkUrl(book.key)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full btn btn-outline flex items-center justify-center space-x-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  <span>View on Open Library</span>
                </a>
              </div>
            </div>

            {/* Book Information */}
            <div className="lg:col-span-2">
              <div className="space-y-6">
                {/* Title and Author */}
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {book.title}
                  </h1>
                  {book.author_name && book.author_name.length > 0 && (
                    <p className="text-xl text-gray-600">
                      by {book.author_name.join(', ')}
                    </p>
                  )}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {book.first_publish_year && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-primary-600">
                        {book.first_publish_year}
                      </div>
                      <div className="text-sm text-gray-600">First Published</div>
                    </div>
                  )}
                  
                  {book.ratings_average && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-primary-600 flex items-center justify-center">
                        <svg className="w-5 h-5 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {book.ratings_average.toFixed(1)}
                      </div>
                      <div className="text-sm text-gray-600">Rating</div>
                    </div>
                  )}
                  
                  {book.edition_count && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-primary-600">
                        {book.edition_count}
                      </div>
                      <div className="text-sm text-gray-600">Editions</div>
                    </div>
                  )}
                  
                  {book.number_of_pages_median && (
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-primary-600">
                        {book.number_of_pages_median}
                      </div>
                      <div className="text-sm text-gray-600">Pages</div>
                    </div>
                  )}
                </div>

                {/* Description */}
                {loading && (
                  <div className="text-center py-4">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary-600 mx-auto"></div>
                  </div>
                )}

                {bookDetails?.description && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                    <div className="prose prose-sm max-w-none text-gray-700">
                      {typeof bookDetails.description === 'string' 
                        ? bookDetails.description 
                        : bookDetails.description?.value || 'No description available.'
                      }
                    </div>
                  </div>
                )}

                {/* Publishers */}
                {book.publisher && book.publisher.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Publishers</h3>
                    <p className="text-gray-700">
                      {book.publisher.slice(0, 3).join(', ')}
                      {book.publisher.length > 3 && ` and ${book.publisher.length - 3} others`}
                    </p>
                  </div>
                )}

                {/* Subjects */}
                {book.subject && book.subject.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">Subjects</h3>
                    <div className="flex flex-wrap gap-2">
                      {book.subject.slice(0, 10).map((subject, index) => (
                        <span
                          key={index}
                          className="inline-block px-3 py-1 text-sm bg-primary-100 text-primary-800 rounded-full"
                        >
                          {subject}
                        </span>
                      ))}
                      {book.subject.length > 10 && (
                        <span className="inline-block px-3 py-1 text-sm bg-gray-100 text-gray-600 rounded-full">
                          +{book.subject.length - 10} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* ISBN */}
                {book.isbn && book.isbn.length > 0 && (
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">ISBN</h3>
                    <p className="text-gray-700 font-mono text-sm">
                      {book.isbn[0]}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}