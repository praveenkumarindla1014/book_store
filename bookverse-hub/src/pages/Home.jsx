import { useLocation } from "react-router-dom";
import { books } from "../data/books";   // All books combined
import Navbar from "../components/Navbar";
import BookCard from "../components/BookCard";

function Home() {
  const location = useLocation();

  // Read ?search= keyword from the URL
  const query = new URLSearchParams(location.search);
  const search = query.get("search")?.toLowerCase() || "";

  // Filter books by search
  const filteredBooks = books.filter((b) =>
    b.title.toLowerCase().includes(search) ||
    b.author.toLowerCase().includes(search) ||
    b.category.toLowerCase().includes(search)
  );

  return (
    <>
      <Navbar />
      <h2 className="page-title">📚 All Books</h2>

      <div className="book-grid">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))
        ) : (
          <p className="not-found">No Books Found</p>
        )}
      </div>
    </>
  );
}

export default Home;
