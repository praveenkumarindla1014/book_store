import Navbar from "../components/Navbar";
import { horror } from "../data/horror";
import BookCard from "../components/BookCard";

function Horror() {
  return (
    <>
      <Navbar />
      <h2 className="page-title">😱 Horror Books</h2>

      <div className="book-grid">
        {horror.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

export default Horror;
