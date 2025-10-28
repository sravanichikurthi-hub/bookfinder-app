import { useState, useEffect } from 'react';
import { FavoriteBook } from '../types';

export function useFavorites() {
  const [favorites, setFavorites] = useState<FavoriteBook[]>([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('bookFinder_favorites');
    if (savedFavorites) {
      try {
        setFavorites(JSON.parse(savedFavorites));
      } catch (error) {
        console.error('Error parsing favorites from localStorage:', error);
      }
    }
  }, []);

  const addToFavorites = (book: any, notes?: string) => {
    const favoriteBook: FavoriteBook = {
      ...book,
      dateAdded: new Date().toISOString(),
      notes,
    };
    
    const updatedFavorites = [...favorites, favoriteBook];
    setFavorites(updatedFavorites);
    localStorage.setItem('bookFinder_favorites', JSON.stringify(updatedFavorites));
  };

  const removeFromFavorites = (bookKey: string) => {
    const updatedFavorites = favorites.filter((book: FavoriteBook) => book.key !== bookKey);
    setFavorites(updatedFavorites);
    localStorage.setItem('bookFinder_favorites', JSON.stringify(updatedFavorites));
  };

  const isFavorite = (bookKey: string) => {
    return favorites.some((book: FavoriteBook) => book.key === bookKey);
  };

  const updateFavoriteNotes = (bookKey: string, notes: string) => {
    const updatedFavorites = favorites.map((book: FavoriteBook) => 
      book.key === bookKey ? { ...book, notes } : book
    );
    setFavorites(updatedFavorites);
    localStorage.setItem('bookFinder_favorites', JSON.stringify(updatedFavorites));
  };

  return {
    favorites,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    updateFavoriteNotes,
  };
}