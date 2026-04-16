# Mission11_Foote — Online Bookstore

IS 413 – Hilton, Mission #11

Full-stack bookstore web app with an ASP.NET Core API backend and a React + TypeScript + Bootstrap frontend.

## Project structure

```
Mission11_Foote/
├── backend/    ASP.NET Core Web API (.NET 10, EF Core + SQLite)
└── frontend/   React + Vite + TypeScript + Bootstrap 5
```

## Features

- Lists all books from the provided SQLite database
- Server-side pagination (5 per page by default)
- User-adjustable page size (5 / 10 / 25 / 50)
- Click the "Sort by Title" button OR the Title column header to toggle A→Z / Z→A / unsorted
- Bootstrap 5 styling (table, pagination, buttons, layout)

## Running locally

Two terminals, one for each side:

**Terminal 1 — Backend** (http://localhost:5280)

```bash
cd backend
dotnet run
```

**Terminal 2 — Frontend** (http://localhost:5173)

```bash
cd frontend
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

## API

`GET /api/Books?pageNum=1&pageSize=5&sortBy=title&sortDir=asc`

Returns `{ books: [...], totalBooks: 16 }`.

## Author

Jonathan Foote — BYU Marriott School of Business
