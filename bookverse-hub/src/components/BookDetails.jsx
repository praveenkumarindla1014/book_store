import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { books } from "../data/books";

function BookDetailsPage() {
  const { id } = useParams();
  const book = books.find((b) => b.id === parseInt(id));

  return (
    <>
      <Navbar />
      <div className="details-container">
        <img src={book.image} className="details-img" />

        <div className="details-info">
          <h1>{book.title}</h1>
          <p><b>Author:</b> {book.author}</p>
          <p><b>Category:</b> {book.category}</p>
          <p><b>Synopsis:</b> {book.synopsis}</p>

          <a href={book.buy} target="_blank">
            <button className="buy-btn">Buy</button>
          </a>
        </div>
      </div>
    </>
  );
}

export default BookDetailsPage;
