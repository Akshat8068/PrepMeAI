import { useState } from 'react';
import Badge from './Badge';

export default function QuestionCard({ question }) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition">
      <div className="flex items-start justify-between gap-4 mb-3">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 flex-1">
          {question.text}
        </h3>
        <Badge difficulty={question.difficulty} />
      </div>

      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="text-sm text-blue-600 hover:text-blue-700 font-medium transition"
      >
        {isExpanded ? 'Hide details' : 'What good answers include'}
      </button>

      {isExpanded && (
        <div className="mt-4 p-4 bg-gray-50 rounded-lg">
          <p className="text-sm text-gray-600">
            A strong answer should cover key concepts, provide examples, and demonstrate practical understanding.
            Consider discussing trade-offs, best practices, and real-world applications.
          </p>
        </div>
      )}
    </div>
  );
}
