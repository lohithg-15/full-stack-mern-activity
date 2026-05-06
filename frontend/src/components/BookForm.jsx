import { useState, useEffect } from 'react'

const BookForm = ({ onAddBook, editingBook, setEditingBook }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: 'Fiction',
    status: 'want-to-read',
    rating: 0,
    review: ''
  })

  useEffect(() => {
    if (editingBook) {
      setFormData(editingBook)
    }
  }, [editingBook])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: name === 'rating' ? parseInt(value) : value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.title || !formData.author) {
      alert('Please fill in title and author')
      return
    }
    onAddBook(formData)
    setFormData({
      title: '',
      author: '',
      genre: 'Fiction',
      status: 'want-to-read',
      rating: 0,
      review: ''
    })
  }

  return (
    <form className="book-form" onSubmit={handleSubmit}>
      <h2>{editingBook ? 'Edit Book' : 'Add a Book'}</h2>
      
      <div className="form-group">
        <label>Title *</label>
        <input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Book title"
        />
      </div>

      <div className="form-group">
        <label>Author *</label>
        <input
          type="text"
          name="author"
          value={formData.author}
          onChange={handleChange}
          placeholder="Author name"
        />
      </div>

      <div className="form-group">
        <label>Genre</label>
        <select name="genre" value={formData.genre} onChange={handleChange}>
          <option>Fiction</option>
          <option>Non-Fiction</option>
          <option>Mystery</option>
          <option>Romance</option>
          <option>Science Fiction</option>
          <option>Fantasy</option>
          <option>Biography</option>
          <option>Self-Help</option>
        </select>
      </div>

      <div className="form-group">
        <label>Status</label>
        <select name="status" value={formData.status} onChange={handleChange}>
          <option value="want-to-read">Want to Read</option>
          <option value="reading">Currently Reading</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <div className="form-group">
        <label>Rating</label>
        <select name="rating" value={formData.rating} onChange={handleChange}>
          <option value="0">Not rated</option>
          <option value="1">⭐</option>
          <option value="2">⭐⭐</option>
          <option value="3">⭐⭐⭐</option>
          <option value="4">⭐⭐⭐⭐</option>
          <option value="5">⭐⭐⭐⭐⭐</option>
        </select>
      </div>

      <div className="form-group">
        <label>Review</label>
        <textarea
          name="review"
          value={formData.review}
          onChange={handleChange}
          placeholder="Your thoughts on the book..."
          rows="4"
        />
      </div>

      <button type="submit" className="btn-submit">
        {editingBook ? 'Update Book' : 'Add Book'}
      </button>
      
      {editingBook && (
        <button 
          type="button" 
          className="btn-cancel"
          onClick={() => {
            setEditingBook(null)
            setFormData({
              title: '',
              author: '',
              genre: 'Fiction',
              status: 'want-to-read',
              rating: 0,
              review: ''
            })
          }}
        >
          Cancel
        </button>
      )}
    </form>
  )
}

export default BookForm
