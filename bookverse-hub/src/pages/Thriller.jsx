import Navbar from "../components/Navbar";
import { thriller } from "../data/thriller";
import BookCard from "../components/BookCard";

function Thriller() {
  return (
    <>
      <Navbar />
      <h2 className="page-title">🔥 Thriller Books</h2>

      <div className="book-grid">
        {thriller.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

export default Thriller;
