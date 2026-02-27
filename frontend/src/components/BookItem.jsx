import { Trash2, RefreshCw } from 'lucide-react'

const STATUS_CYCLE = ['To Read', 'Reading', 'Completed']

const STATUS_STYLES = {
  'To Read': 'bg-yellow-100 text-yellow-800',
  Reading: 'bg-blue-100 text-blue-800',
  Completed: 'bg-green-100 text-green-800',
}

function nextStatus(current) {
  const idx = STATUS_CYCLE.indexOf(current)
  return STATUS_CYCLE[(idx + 1) % STATUS_CYCLE.length]
}

export default function BookItem({ book, onToggleStatus, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 px-5 py-4 flex items-center gap-4">
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-gray-800 truncate">{book.title}</p>
        <p className="text-sm text-gray-500 truncate">{book.author}</p>
      </div>

      <span
        className={`text-xs font-medium px-3 py-1 rounded-full whitespace-nowrap ${STATUS_STYLES[book.status]}`}
      >
        {book.status}
      </span>

      <button
        onClick={() => onToggleStatus(book.id, nextStatus(book.status))}
        title={`Change to "${nextStatus(book.status)}"`}
        className="p-2 rounded-lg text-indigo-600 hover:bg-indigo-50 transition-colors"
      >
        <RefreshCw size={16} />
      </button>

      <button
        onClick={() => onDelete(book.id)}
        title="Delete book"
        className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors"
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}
