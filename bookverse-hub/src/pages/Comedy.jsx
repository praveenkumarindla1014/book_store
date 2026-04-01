import Navbar from "../components/Navbar";
import { comedy } from "../data/comedy";
import BookCard from "../components/BookCard";

function Comedy() {
  return (
    <>
      <Navbar />
      <h2 className="page-title">😂 Comedy Books</h2>

      <div className="book-grid">
        {comedy.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </>
  );
}

export default Comedy;
