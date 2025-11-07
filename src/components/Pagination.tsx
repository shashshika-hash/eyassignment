import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface SimplePaginationProps {
  page: number;
  pages: number;
  onChange: (newPage: number) => void;
  className?: string;
}

export const Pagination: React.FC<SimplePaginationProps> = ({
  page,
  pages,
  onChange,
  className = '',
}) => {
  const getPagesToShow = () => {
    const gap = 2;
    const nums = [];
    const numsWithDots = [];

    for (
      let i = Math.max(2, page - gap);
      i <= Math.min(pages - 1, page + gap);
      i++
    ) {
      nums.push(i);
    }

    if (page - gap > 2) {
      numsWithDots.push(1, '...');
    } else {
      numsWithDots.push(1);
    }

    numsWithDots.push(...nums);

    if (page + gap < pages - 1) {
      numsWithDots.push('...', pages);
    } else if (pages > 1) {
      numsWithDots.push(pages);
    }

    return numsWithDots;
  };

  return (
    <nav className={`flex items-center justify-center space-x-1 ${className}`}>
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="p-2 rounded-lg border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Previous page"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {getPagesToShow().map((num, idx) => (
        <div key={idx}>
          {num === '...' ? (
            <span className="px-3 py-2 text-gray-500">...</span>
          ) : (
            <button
              onClick={() => onChange(num as number)}
              className={`px-3 py-2 rounded-lg border font-medium ${
                page === num
                  ? 'bg-blue-600 text-white border-blue-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-50'
              }`}
            >
              {num}
            </button>
          )}
        </div>
      ))}

      <button
        onClick={() => onChange(page + 1)}
        disabled={page === pages}
        className="p-2 rounded-lg border border-gray-300 bg-white text-gray-500 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        aria-label="Next page"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </nav>
  );
};