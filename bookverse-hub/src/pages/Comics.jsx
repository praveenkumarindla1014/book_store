import Navbar from "../components/Navbar";
import { comics } from "../data/comics";
import BookCard from "../components/BookCard";

function Comics() {
  return (
    <>
      <Navbar />
      <h2 className="page-title">📚 Comics</h2>

      <div className="book-grid">
        {comics.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

export default Comics;
