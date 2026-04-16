import BookList from './components/BookList';

function App() {
  return (
    <div>
      <header className="bg-dark text-light py-4 mb-4 shadow-sm">
        <div className="container">
          <h1 className="mb-1">
            <span aria-hidden="true">📚</span> The Online Bookstore
          </h1>
          <p className="mb-0 text-secondary">
            Prof. Hilton&apos;s hand-picked collection of favorite reads.
          </p>
        </div>
      </header>

      <main className="container pb-5">
        <BookList />
      </main>

      <footer className="bg-dark text-secondary text-center py-3 mt-5">
        <small>
          &copy; {new Date().getFullYear()} Mission 11 &mdash; Jonathan Foote, IS 413
        </small>
      </footer>
    </div>
  );
}

export default App;
