using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Mission11_Foote.Data;
using Mission11_Foote.Models;

namespace Mission11_Foote.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly BookstoreDbContext _context;

    public BooksController(BookstoreDbContext context)
    {
        _context = context;
    }

    /// <summary>
    /// Returns a paginated list of books, plus a total count so the
    /// frontend can render pagination controls.
    /// </summary>
    /// <param name="pageSize">How many books per page (default 5).</param>
    /// <param name="pageNum">Which page to return (1-indexed; default 1).</param>
    /// <param name="sortBy">Field to sort by. Currently supports "title".</param>
    /// <param name="sortDir">Sort direction: "asc" (default) or "desc".</param>
    [HttpGet]
    public async Task<IActionResult> GetBooks(
        int pageSize = 5,
        int pageNum = 1,
        string? sortBy = null,
        string? sortDir = "asc")
    {
        // Defensive: clamp weird values
        if (pageSize < 1) pageSize = 5;
        if (pageNum < 1) pageNum = 1;

        IQueryable<Book> query = _context.Books;

        // Sorting — only implementing title for this assignment,
        // but this is structured so more fields can be added later.
        if (!string.IsNullOrWhiteSpace(sortBy) &&
            sortBy.Equals("title", StringComparison.OrdinalIgnoreCase))
        {
            query = sortDir?.ToLower() == "desc"
                ? query.OrderByDescending(b => b.Title)
                : query.OrderBy(b => b.Title);
        }
        else
        {
            // Default order matches DB insertion order (by PK)
            query = query.OrderBy(b => b.BookID);
        }

        var totalBooks = await query.CountAsync();

        var books = await query
            .Skip((pageNum - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return Ok(new
        {
            books,
            totalBooks
        });
    }
}
