import { useState } from 'react'

const CategoryFilters = ({ categories, selectedCategory, onCategoryChange }) => {
  const allCategories = ['All', ...categories]

  return (
    <div className="flex flex-wrap justify-center gap-3 mb-8 px-4 sm:px-6 lg:px-8">
      {allCategories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`
            px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105
            ${selectedCategory === category
              ? 'bg-primary-600 text-white shadow-lg shadow-primary-300/50'
              : 'bg-white text-gray-700 border border-gray-300 hover:border-primary-400 hover:bg-primary-50 hover:text-primary-700 shadow-sm'
            }
          `}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

export default CategoryFilters
