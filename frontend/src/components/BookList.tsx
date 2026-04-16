import { useEffect, useState } from 'react';

// Matches the shape of Book on the backend
interface Book {
  bookID: number;
  title: string;
  author: string;
  publisher: string;
  isbn: string;
  classification: string;
  category: string;
  pageCount: number;
  price: number;
}

// Shape of the response envelope from GET /api/Books
interface BooksResponse {
  books: Book[];
  totalBooks: number;
}

// Sort direction for the title column (null = unsorted, default DB order)
type SortDir = 'asc' | 'desc' | null;

// Where the API lives. Hard-coded here because the dev-server origin is fixed.
// In a real app you'd put this in an env var.
const API_BASE = 'http://localhost:5280/api';

function BookList() {
  const [books, setBooks] = useState<Book[]>([]);
  const [totalBooks, setTotalBooks] = useState(0);

  const [pageNum, setPageNum] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortDir, setSortDir] = useState<SortDir>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch books whenever page, size, or sort changes
  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          pageNum: String(pageNum),
          pageSize: String(pageSize),
        });
        if (sortDir) {
          params.append('sortBy', 'title');
          params.append('sortDir', sortDir);
        }

        const response = await fetch(`${API_BASE}/Books?${params}`);
        if (!response.ok) {
          throw new Error(`API returned ${response.status}`);
        }

        const data: BooksResponse = await response.json();
        setBooks(data.books);
        setTotalBooks(data.totalBooks);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'Unknown error';
        setError(`Failed to load books: ${msg}`);
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [pageNum, pageSize, sortDir]);

  const totalPages = Math.max(1, Math.ceil(totalBooks / pageSize));

  // When the user changes page size, reset to page 1 so they don't end up past the end
  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setPageNum(1);
  };

  // Cycles through: unsorted → asc → desc → unsorted
  const toggleTitleSort = () => {
    setSortDir((prev) => (prev === null ? 'asc' : prev === 'asc' ? 'desc' : null));
    setPageNum(1);
  };

  const sortIndicator =
    sortDir === 'asc' ? ' ▲' : sortDir === 'desc' ? ' ▼' : '';

  return (
    <section>
      {/* Toolbar: page size + sort button */}
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-3 gap-2">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="pageSizeSelect" className="form-label mb-0">
            Results per page:
          </label>
          <select
            id="pageSizeSelect"
            className="form-select form-select-sm"
            style={{ width: 'auto' }}
            value={pageSize}
            onChange={handlePageSizeChange}
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
          </select>
        </div>

        <button
          type="button"
          className="btn btn-outline-primary btn-sm"
          onClick={toggleTitleSort}
        >
          Sort by Title{sortIndicator}
        </button>
      </div>

      {/* Loading / error states */}
      {loading && (
        <div className="text-center py-4 text-muted">
          <div className="spinner-border spinner-border-sm me-2" role="status" />
          Loading books...
        </div>
      )}

      {error && <div className="alert alert-danger">{error}</div>}

      {/* Book table */}
      {!loading && !error && (
        <>
          <div className="table-responsive shadow-sm rounded">
            <table className="table table-striped table-hover align-middle mb-0">
              <thead className="table-dark">
                <tr>
                  <th
                    role="button"
                    onClick={toggleTitleSort}
                    style={{ cursor: 'pointer' }}
                    title="Click to toggle sort"
                  >
                    Title{sortIndicator}
                  </th>
                  <th>Author</th>
                  <th>Publisher</th>
                  <th>ISBN</th>
                  <th>Classification</th>
                  <th>Category</th>
                  <th className="text-end">Pages</th>
                  <th className="text-end">Price</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.bookID}>
                    <td className="fw-semibold">{book.title}</td>
                    <td>{book.author}</td>
                    <td>{book.publisher}</td>
                    <td className="text-nowrap">{book.isbn}</td>
                    <td>{book.classification}</td>
                    <td>{book.category}</td>
                    <td className="text-end">{book.pageCount}</td>
                    <td className="text-end">${book.price.toFixed(2)}</td>
                  </tr>
                ))}
                {books.length === 0 && (
                  <tr>
                    <td colSpan={8} className="text-center text-muted py-3">
                      No books found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination + summary */}
          <div className="d-flex flex-wrap justify-content-between align-items-center mt-3 gap-2">
            <small className="text-muted">
              Showing page {pageNum} of {totalPages} ({totalBooks} total book
              {totalBooks === 1 ? '' : 's'})
            </small>

            <nav aria-label="Book list pagination">
              <ul className="pagination pagination-sm mb-0">
                <li className={`page-item ${pageNum === 1 ? 'disabled' : ''}`}>
                  <button
                    className="page-link"
                    onClick={() => setPageNum((p) => Math.max(1, p - 1))}
                    disabled={pageNum === 1}
                  >
                    Previous
                  </button>
                </li>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                  <li
                    key={n}
                    className={`page-item ${n === pageNum ? 'active' : ''}`}
                  >
                    <button className="page-link" onClick={() => setPageNum(n)}>
                      {n}
                    </button>
                  </li>
                ))}
                <li
                  className={`page-item ${
                    pageNum === totalPages ? 'disabled' : ''
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() =>
                      setPageNum((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={pageNum === totalPages}
                  >
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        </>
      )}
    </section>
  );
}

export default BookList;
