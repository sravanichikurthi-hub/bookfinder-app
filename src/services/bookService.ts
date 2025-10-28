import { SearchResponse, SearchFilters } from '../types';

const BASE_URL = 'https://openlibrary.org/search.json';

export const bookService = {
  async searchBooks(filters: SearchFilters, page = 1, limit = 20): Promise<SearchResponse> {
    const { searchTerm, searchType, language, yearFrom, yearTo, hasAvailableBook } = filters;
    
    if (!searchTerm.trim()) {
      return { docs: [], num_found: 0, start: 0, numFound: 0 };
    }

    const params = new URLSearchParams();
    
    // Build search query based on type
    switch (searchType) {
      case 'title':
        params.append('title', searchTerm);
        break;
      case 'author':
        params.append('author', searchTerm);
        break;
      case 'subject':
        params.append('subject', searchTerm);
        break;
      case 'isbn':
        params.append('isbn', searchTerm);
        break;
      default:
        params.append('q', searchTerm);
    }

    // Add filters
    if (language) {
      params.append('language', language);
    }
    
    if (yearFrom) {
      params.append('first_publish_year', `[${yearFrom} TO ${yearTo || '*'}]`);
    }
    
    if (hasAvailableBook) {
      params.append('has_fulltext', 'true');
    }

    // Pagination
    params.append('offset', ((page - 1) * limit).toString());
    params.append('limit', limit.toString());
    
    // Request specific fields for better performance
    params.append('fields', 'key,title,author_name,first_publish_year,isbn,cover_i,publisher,subject,language,number_of_pages_median,ratings_average,ratings_count,publish_year,edition_count');

    try {
      const response = await fetch(`${BASE_URL}?${params}`);
      
      if (!response.ok) {
        throw new Error(`Search failed: ${response.status} ${response.statusText}`);
      }
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Error searching books:', error);
      throw error;
    }
  },

  async getBookDetails(workId: string) {
    try {
      const response = await fetch(`https://openlibrary.org${workId}.json`);
      if (!response.ok) {
        throw new Error(`Failed to fetch book details: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching book details:', error);
      throw error;
    }
  },

  getCoverUrl(coverId: number, size: 'S' | 'M' | 'L' = 'M'): string {
    return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
  },

  getWorkUrl(workKey: string): string {
    return `https://openlibrary.org${workKey}`;
  },

  async getPopularBooks(subject = 'trending', page = 1, limit = 20): Promise<SearchResponse> {
    const params = new URLSearchParams({
      subject,
      limit: limit.toString(),
      offset: ((page - 1) * limit).toString(),
      fields: 'key,title,author_name,first_publish_year,isbn,cover_i,publisher,subject,language,number_of_pages_median,ratings_average,ratings_count,publish_year,edition_count'
    });

    try {
      const response = await fetch(`${BASE_URL}?${params}`);
      
      if (!response.ok) {
        throw new Error(`Failed to fetch popular books: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Error fetching popular books:', error);
      throw error;
    }
  }
};