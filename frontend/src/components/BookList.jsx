import BookItem from './BookItem'
import { BookOpen } from 'lucide-react'

export default function BookList({ books, onToggleStatus, onDelete }) {
  if (books.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-gray-400">
        <BookOpen size={48} className="mb-3 opacity-40" />
        <p className="text-lg font-medium">Your reading list is empty.</p>
        <p className="text-sm">Add a book above to get started!</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      {books.map((book) => (
        <BookItem
          key={book.id}
          book={book}
          onToggleStatus={onToggleStatus}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
