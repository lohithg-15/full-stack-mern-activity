const BookList = ({ books, onDelete, onEdit }) => {
  const getStatusLabel = (status) => {
    const labels = {
      'want-to-read': '📌 Want to Read',
      'reading': '📖 Currently Reading',
      'completed': '✅ Completed'
    }
    return labels[status] || status
  }

  const getRatingStars = (rating) => {
    return '⭐'.repeat(rating) || 'Not rated'
  }

  if (books.length === 0) {
    return <div className="empty-state">No books found. Add your first book!</div>
  }

  return (
    <div className="book-list">
      {books.map(book => (
        <div key={book._id} className="book-card">
          <div className="book-header">
            <h3>{book.title}</h3>
            <span className="status-badge">{getStatusLabel(book.status)}</span>
          </div>
          
          <p className="book-author">by {book.author}</p>
          
          <div className="book-meta">
            <span className="genre">{book.genre}</span>
            <span className="rating">{getRatingStars(book.rating)}</span>
          </div>

          {book.review && (
            <p className="book-review">{book.review}</p>
          )}

          <div className="book-actions">
            <button className="btn-edit" onClick={() => onEdit(book)}>
              Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(book._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default BookList
