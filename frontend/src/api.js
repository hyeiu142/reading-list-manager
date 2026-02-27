import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8000',
})

export const getBooks = () => api.get('/books')
export const createBook = (book) => api.post('/books', book)
export const updateBookStatus = (id, status) =>
  api.patch(`/books/${id}/status`, { status })
export const deleteBook = (id) => api.delete(`/books/${id}`)
