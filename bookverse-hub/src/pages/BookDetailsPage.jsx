import { useParams, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import { books } from "../data/books";

function BookDetailsPage() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  if (!book) {
    return (
      <>
        <Navbar />
        <div className="details-container">
          <p className="not-found">Book not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="details-container">
        <div className="details-image-section">
          <img className="details-img" src={book.image} alt={book.title} />
        </div>

        <div className="details-info">
          <div className="details-header">
            <span className="details-category">{book.category}</span>
            <h1 className="details-title">{book.title}</h1>
            <p className="details-author">
              <span className="author-label">Author:</span>
              <span className="author-name">{book.author}</span>
            </p>
          </div>

          <div className="details-content">
            <div className="details-section">
              <h3 className="section-title">Synopsis</h3>
              <p className="synopsis-text">{book.synopsis}</p>
            </div>

            {book.description && (
              <div className="details-section">
                <h3 className="section-title">Description</h3>
                <p className="description-text">{book.description}</p>
              </div>
            )}
          </div>

          <div className="details-actions">
            <Link to="/read">
              <button className="read-btn">
                <span>📖</span> Read Online
              </button>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export default BookDetailsPage;
