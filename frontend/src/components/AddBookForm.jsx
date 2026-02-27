import { useState } from 'react'
import { PlusCircle } from 'lucide-react'

const STATUSES = ['To Read', 'Reading', 'Completed']

export default function AddBookForm({ onAdd }) {
  const [title, setTitle] = useState('')
  const [author, setAuthor] = useState('')
  const [status, setStatus] = useState('To Read')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!title.trim() || !author.trim()) {
      setError('Title and author are required.')
      return
    }
    setError('')
    await onAdd({ title: title.trim(), author: author.trim(), status })
    setTitle('')
    setAuthor('')
    setStatus('To Read')
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl shadow p-6 mb-8 flex flex-col gap-4"
    >
      <h2 className="text-xl font-semibold text-gray-700">Add a New Book</h2>
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="text"
          placeholder="Book title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
        <button
          type="submit"
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2 rounded-lg transition-colors"
        >
          <PlusCircle size={18} />
          Add
        </button>
      </div>
    </form>
  )
}
