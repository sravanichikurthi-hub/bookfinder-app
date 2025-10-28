export interface Book {
  key: string;
  title: string;
  author_name?: string[];
  first_publish_year?: number;
  isbn?: string[];
  cover_i?: number;
  publisher?: string[];
  subject?: string[];
  language?: string[];
  number_of_pages_median?: number;
  ratings_average?: number;
  ratings_count?: number;
  publish_year?: number[];
  edition_count?: number;
}

export interface SearchResponse {
  docs: Book[];
  num_found: number;
  start: number;
  numFound: number;
}

export interface SearchFilters {
  searchTerm: string;
  searchType: 'title' | 'author' | 'subject' | 'isbn';
  language?: string;
  yearFrom?: number;
  yearTo?: number;
  hasAvailableBook?: boolean;
}

export interface FavoriteBook extends Book {
  dateAdded: string;
  notes?: string;
}

export type SortOption = 'relevance' | 'title' | 'author' | 'year' | 'rating';