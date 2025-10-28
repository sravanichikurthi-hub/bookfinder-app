import { useState } from 'react';
import { FavoriteBook } from '../types';
import { bookService } from '../services/bookService';

interface FavoritesListProps {
  favorites: FavoriteBook[];
  onBookSelect: (book: FavoriteBook) => void;
  onRemoveFavorite: (bookKey: string) => void;
  onUpdateNotes: (bookKey: string, notes: string) => void;
}

export function FavoritesList({ 
  favorites, 
  onBookSelect, 
  onRemoveFavorite, 
  onUpdateNotes 
}: FavoritesListProps) {
  const [editingNotes, setEditingNotes] = useState<string | null>(null);
  const [notesValue, setNotesValue] = useState('');

  const handleEditNotes = (book: FavoriteBook) => {
    setEditingNotes(book.key);
    setNotesValue(book.notes || '');
  };

  const handleSaveNotes = (bookKey: string) => {
    onUpdateNotes(bookKey, notesValue);
    setEditingNotes(null);
    setNotesValue('');
  };

  const handleCancelEdit = () => {
    setEditingNotes(null);
    setNotesValue('');
  };

  if (favorites.length === 0) {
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
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No favorites yet
        </h3>
        <p className="text-gray-600">
          Books you mark as favorites will appear here. Start exploring to build your reading list!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold text-gray-900">
          My Favorites ({favorites.length})
        </h1>
      </div>

      <div className="grid gap-6">
        {favorites.map((book) => {
          const coverUrl = book.cover_i 
            ? bookService.getCoverUrl(book.cover_i, 'M')
            : null;

          const isEditing = editingNotes === book.key;

          return (
            <div key={book.key} className="card p-6">
              <div className="flex space-x-6">
                {/* Book Cover */}
                <div className="flex-shrink-0">
                  <div 
                    className="cursor-pointer"
                    onClick={() => onBookSelect(book)}
                  >
                    {coverUrl ? (
                      <img
                        src={coverUrl}
                        alt={book.title}
                        className="w-20 h-30 object-cover rounded shadow-sm hover:shadow-md transition-shadow"
                        loading="lazy"
                      />
                    ) : (
                      <div className="w-20 h-30 bg-gray-200 rounded shadow-sm flex items-center justify-center hover:shadow-md transition-shadow">
                        <svg
                          className="w-10 h-10 text-gray-400"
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
                </div>

                {/* Book Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1 min-w-0">
                      <h3 
                        className="text-xl font-semibold text-gray-900 hover:text-primary-600 cursor-pointer transition-colors"
                        onClick={() => onBookSelect(book)}
                      >
                        {book.title}
                      </h3>
                      {book.author_name && book.author_name.length > 0 && (
                        <p className="text-gray-600 mt-1">
                          by {book.author_name.slice(0, 2).join(', ')}
                          {book.author_name.length > 2 && ` and ${book.author_name.length - 2} others`}
                        </p>
                      )}
                      <p className="text-sm text-gray-500 mt-2">
                        Added on {new Date(book.dateAdded).toLocaleDateString()}
                      </p>
                    </div>

                    <button
                      onClick={() => onRemoveFavorite(book.key)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                      title="Remove from favorites"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                    </button>
                  </div>

                  {/* Book Details */}
                  <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-4">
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
                  </div>

                  {/* Notes Section */}
                  <div className="border-t border-gray-200 pt-4">
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-700">Personal Notes</label>
                      {!isEditing && (
                        <button
                          onClick={() => handleEditNotes(book)}
                          className="text-sm text-primary-600 hover:text-primary-700"
                        >
                          {book.notes ? 'Edit' : 'Add notes'}
                        </button>
                      )}
                    </div>

                    {isEditing ? (
                      <div className="space-y-3">
                        <textarea
                          value={notesValue}
                          onChange={(e) => setNotesValue(e.target.value)}
                          placeholder="Add your thoughts about this book..."
                          className="input w-full h-24 resize-none"
                          autoFocus
                        />
                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => handleSaveNotes(book.key)}
                            className="btn btn-primary px-3 py-1 text-sm"
                          >
                            Save
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="btn btn-secondary px-3 py-1 text-sm"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <p className="text-gray-600 text-sm">
                        {book.notes || 'No notes added yet.'}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}