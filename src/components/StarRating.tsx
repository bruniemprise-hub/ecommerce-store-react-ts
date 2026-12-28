import React from 'react'

interface StarRatingProps {
  rate:  number
  count: number
}

const StarRating: React.FC<StarRatingProps> = ({ rate, count }) => {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = rate >= star
          const half   = !filled && rate >= star - 0.5
          return (
            <span
              key={star}
              className={`text-sm ${
                filled ? 'text-yellow-400' : half ? 'text-yellow-300' : 'text-gray-600'
              }`}
            >
              {filled ? '★' : half ? '★' : '☆'}
            </span>
          )
        })}
      </div>
      <span className="text-xs text-gray-400">
        {rate.toFixed(1)} ({count})
      </span>
    </div>
  )
}

export default StarRating
