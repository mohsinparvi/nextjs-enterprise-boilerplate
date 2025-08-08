"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useCallback } from "react";

interface ClientFiltersProps {
  categories: string[];
  tags: string[];
}

export function ClientFilters({ categories, tags }: ClientFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [search, setSearch] = useState(searchParams.get('search') || '');
  
  const updateURL = useCallback((key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    
    // Reset page when filtering
    params.delete('page');
    
    router.push(`/blog?${params.toString()}`);
  }, [searchParams, router]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    updateURL('search', search || null);
  };

  const currentCategory = searchParams.get('category');
  const currentTag = searchParams.get('tag');
  const currentSort = searchParams.get('sortBy') || 'date';
  const currentOrder = searchParams.get('sortOrder') || 'desc';

  return (
    <div className="space-y-6">
      {/* Search */}
      <form onSubmit={handleSearch} className="space-y-2">
        <label htmlFor="search" className="block text-sm font-medium">
          Search Posts
        </label>
        <div className="flex gap-2">
          <input
            type="text"
            id="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search blog posts..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="submit"
            className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
          >
            Search
          </button>
        </div>
        {search && (
          <button
            type="button"
            onClick={() => {
              setSearch('');
              updateURL('search', null);
            }}
            className="text-sm text-gray-500 hover:text-gray-700"
          >
            Clear search
          </button>
        )}
      </form>

      {/* Categories */}
      <div className="space-y-2">
        <h3 className="font-medium">Categories</h3>
        <div className="space-y-1">
          <button
            onClick={() => updateURL('category', null)}
            className={`block w-full text-left px-3 py-1 rounded ${
              !currentCategory ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'
            }`}
          >
            All Categories
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => updateURL('category', category)}
              className={`block w-full text-left px-3 py-1 rounded ${
                currentCategory === category ? 'bg-blue-100 text-blue-800' : 'hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Tags */}
      <div className="space-y-2">
        <h3 className="font-medium">Tags</h3>
        <div className="flex flex-wrap gap-2">
          {tags.slice(0, 15).map((tag) => (
            <button
              key={tag}
              onClick={() => updateURL('tag', currentTag === tag ? null : tag)}
              className={`px-2 py-1 text-xs rounded-full border transition-colors ${
                currentTag === tag 
                  ? 'bg-blue-100 text-blue-800 border-blue-300' 
                  : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </div>

      {/* Sort Options */}
      <div className="space-y-2">
        <h3 className="font-medium">Sort By</h3>
        <select 
          value={currentSort}
          onChange={(e) => updateURL('sortBy', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="date">Date</option>
          <option value="title">Title</option>
          <option value="author">Author</option>
        </select>
        <select 
          value={currentOrder}
          onChange={(e) => updateURL('sortOrder', e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md"
        >
          <option value="desc">Newest First</option>
          <option value="asc">Oldest First</option>
        </select>
      </div>

      {/* Clear All Filters */}
      {(currentCategory || currentTag || search) && (
        <button
          onClick={() => router.push('/blog')}
          className="w-full bg-gray-200 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-300 transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );
}
