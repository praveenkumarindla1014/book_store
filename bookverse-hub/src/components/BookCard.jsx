import { useNavigate } from "react-router-dom";

function BookCard({ book }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/book/${book.id}`);
  };

  return (
    <div className="book-card" onClick={handleClick}>
      <div className="book-card-image-wrapper">
        <img src={book.image} alt={book.title} />
        <div className="book-card-overlay">
          <span className="view-details">View Details</span>
        </div>
      </div>
      <div className="book-card-content">
        <h3 className="book-card-title">{book.title}</h3>
        <p className="book-card-author">by {book.author}</p>
        <span className="book-card-category">{book.category}</span>
      </div>
    </div>
  );
}

export default BookCard;
