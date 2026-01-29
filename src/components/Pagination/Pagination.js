import './Pagination.css'

export default function Pagination({page, setPage}) {
  return (
    <div className="pagination">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        Prev
      </button>
      <span>{page}</span>
      <button type="button" onClick={() => setPage(page + 1)}>
        Next
      </button>
    </div>
  )
}
