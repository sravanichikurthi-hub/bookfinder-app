import { useState } from 'react';
import { SearchFilters, SortOption } from '../types';

interface SearchBarProps {
  searchFilters: SearchFilters;
  onSearchChange: (filters: SearchFilters) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
}

export function SearchBar({ searchFilters, onSearchChange, sortBy, onSortChange }: SearchBarProps) {
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  const handleInputChange = (field: keyof SearchFilters, value: any) => {
    onSearchChange({
      ...searchFilters,
      [field]: value,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
      <div className="space-y-4">
        {/* Main search bar */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search for books..."
              value={searchFilters.searchTerm}
              onChange={(e) => handleInputChange('searchTerm', e.target.value)}
              className="input w-full text-lg"
            />
          </div>
          <div className="flex gap-2">
            <select
              value={searchFilters.searchType}
              onChange={(e) => handleInputChange('searchType', e.target.value)}
              className="input min-w-[120px]"
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="subject">Subject</option>
              <option value="isbn">ISBN</option>
            </select>
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className="btn btn-outline px-4 py-2 whitespace-nowrap"
            >
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.707A1 1 0 013 7V4z"
                />
              </svg>
              Filters
            </button>
          </div>
        </div>

        {/* Advanced filters */}
        {showAdvancedFilters && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-gray-200">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Language
              </label>
              <select
                value={searchFilters.language || ''}
                onChange={(e) => handleInputChange('language', e.target.value || undefined)}
                className="input w-full"
              >
                <option value="">Any Language</option>
                <option value="eng">English</option>
                <option value="spa">Spanish</option>
                <option value="fre">French</option>
                <option value="ger">German</option>
                <option value="ita">Italian</option>
                <option value="por">Portuguese</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year From
              </label>
              <input
                type="number"
                placeholder="e.g., 2000"
                value={searchFilters.yearFrom || ''}
                onChange={(e) => handleInputChange('yearFrom', e.target.value ? parseInt(e.target.value) : undefined)}
                className="input w-full"
                min="1000"
                max={new Date().getFullYear()}
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year To
              </label>
              <input
                type="number"
                placeholder="e.g., 2023"
                value={searchFilters.yearTo || ''}
                onChange={(e) => handleInputChange('yearTo', e.target.value ? parseInt(e.target.value) : undefined)}
                className="input w-full"
                min="1000"
                max={new Date().getFullYear()}
              />
            </div>
            
            <div className="flex items-center">
              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={searchFilters.hasAvailableBook || false}
                  onChange={(e) => handleInputChange('hasAvailableBook', e.target.checked)}
                  className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                />
                <span className="text-sm font-medium text-gray-700">
                  Has full text
                </span>
              </label>
            </div>
          </div>
        )}

        {/* Sort options */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-gray-700">Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="input"
            >
              <option value="relevance">Relevance</option>
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="year">Publication Year</option>
              <option value="rating">Rating</option>
            </select>
          </div>
          
          {searchFilters.searchTerm && (
            <button
              onClick={() => onSearchChange({ searchTerm: '', searchType: 'title' })}
              className="text-sm text-gray-500 hover:text-gray-700"
            >
              Clear search
            </button>
          )}
        </div>
      </div>
    </div>
  );
}