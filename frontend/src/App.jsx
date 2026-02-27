import { useState, useEffect } from 'react'
import { Library } from 'lucide-react'
import AddBookForm from './components/AddBookForm'
import BookList from './components/BookList'
import { getBooks, createBook, updateBookStatus, deleteBook } from './api'

export default function App() {
  const [books, setBooks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchBooks = async () => {
    try {
      const res = await getBooks()
      setBooks(res.data)
    } catch {
      setError('Failed to load books. Make sure the backend is running.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBooks()
  }, [])

  const handleAdd = async (bookData) => {
    try {
      const res = await createBook(bookData)
      setBooks((prev) => [...prev, res.data])
    } catch {
      setError('Failed to add book.')
    }
  }

  const handleToggleStatus = async (id, newStatus) => {
    try {
      const res = await updateBookStatus(id, newStatus)
      setBooks((prev) => prev.map((b) => (b.id === id ? res.data : b)))
    } catch {
      setError('Failed to update status.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteBook(id)
      setBooks((prev) => prev.filter((b) => b.id !== id))
    } catch {
      setError('Failed to delete book.')
    }
  }

  const stats = {
    total: books.length,
    toRead: books.filter((b) => b.status === 'To Read').length,
    reading: books.filter((b) => b.status === 'Reading').length,
    completed: books.filter((b) => b.status === 'Completed').length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      <div className="max-w-3xl mx-auto px-4 py-10">
        {/* Header */}
        <header className="flex items-center gap-3 mb-8">
          <div className="bg-indigo-600 text-white p-3 rounded-xl">
            <Library size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Digital Reading List</h1>
            <p className="text-gray-500 text-sm">Track your reading journey</p>
          </div>
        </header>

        {/* Stats */}
        {books.length > 0 && (
          <div className="grid grid-cols-4 gap-3 mb-8">
            {[
              { label: 'Total', value: stats.total, color: 'bg-gray-100 text-gray-700' },
              { label: 'To Read', value: stats.toRead, color: 'bg-yellow-100 text-yellow-700' },
              { label: 'Reading', value: stats.reading, color: 'bg-blue-100 text-blue-700' },
              { label: 'Completed', value: stats.completed, color: 'bg-green-100 text-green-700' },
            ].map(({ label, value, color }) => (
              <div
                key={label}
                className={`rounded-xl p-4 text-center font-semibold ${color}`}
              >
                <p className="text-2xl">{value}</p>
                <p className="text-xs mt-1">{label}</p>
              </div>
            ))}
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="mb-4 bg-red-50 border border-red-200 text-red-600 rounded-lg px-4 py-3 text-sm flex justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="font-bold ml-4">✕</button>
          </div>
        )}

        {/* Add Form */}
        <AddBookForm onAdd={handleAdd} />

        {/* Book List */}
        {loading ? (
          <div className="text-center py-16 text-gray-400">Loading...</div>
        ) : (
          <BookList
            books={books}
            onToggleStatus={handleToggleStatus}
            onDelete={handleDelete}
          />
        )}
      </div>
    </div>
  )
}
