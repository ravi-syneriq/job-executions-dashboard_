import React, { useEffect, useState, useCallback, useMemo } from "react";
import { fetchJobs } from "./api";
import JobTable from "./components/JobTable";

function App() {
  const [data, setData] = useState({ jobs: [], total: 0, totalPages: 0 });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [sortField, setSortField] = useState("executedAt");
  const [sortDirection, setSortDirection] = useState("desc");

  const loadJobs = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await fetchJobs({
        page,
        size: pageSize,
        sort: { by: sortField, direction: sortDirection },
        title: search.trim() || undefined
      });
      const totalJobs = res.page?.totalJobs || 0;
      setData({
        jobs: res.data || [],
        total: totalJobs,
        totalPages: Math.ceil(totalJobs / pageSize)
      });
    } catch (err) {
      setError("Failed to fetch jobs");
    } finally {
      setLoading(false);
    }
  }, [page, pageSize, sortField, sortDirection, search]);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(prev => prev === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("desc");
    }
  };

  const handleSearchChange = (e) => {
    const val = e.target.value;
    setSearchInput(val);
    if (!val.trim()) {
      setSearch("");
      setPage(1);
    }
  };

  const handleSearchKeyPress = (e) => {
    if (e.key === "Enter" && searchInput.trim()) {
      setSearch(searchInput);
      setPage(1);
    }
  };

  const displayJobs = useMemo(() => {
    if (!search.trim()) return data.jobs;
    const s = search.toLowerCase();
    return data.jobs.filter(job =>
      job.title?.toLowerCase().includes(s) ||
      job.jobId?.toString().toLowerCase().includes(s)
    );
  }, [data.jobs, search]);

  return (
    <div className="container">
      <header className="app-header">
        <h1>Job Executions</h1>
        <div className="stats-header">
          {search ? `Found: ${displayJobs.length}` : `Total: ${data.total}`}
        </div>
      </header>

      <div className="controls-bar">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by title (Press Enter)..."
            value={searchInput}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyPress}
          />
        </div>
        <div className="sort-hint">Click column headers to sort</div>
      </div>

      {loading ? (
        <div className="table-message">Loading jobs...</div>
      ) : error ? (
        <div className="error">{error}</div>
      ) : (
        <>
          <JobTable
            jobs={displayJobs}
            loading={false}
            onSort={handleSort}
            sortField={sortField}
            sortDirection={sortDirection}
          />

          {/* Only show pagination if there are results and either:
              1. The current page is full (suggesting more might exist)
              2. We are already beyond the first page (need to go back)
              3. The reported total pages exceeds 1
          */}
          {displayJobs.length > 0 && (displayJobs.length >= pageSize || page > 1) && data.totalPages > 1 && (
            <div className="pagination">
              <div className="pagination-left">
                <div className="page-size-selector">
                  <select value={pageSize} onChange={(e) => { setPageSize(Number(e.target.value)); setPage(1); }}>
                    {[5, 10, 20, 50, 100].map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                  <label>Rows per page</label>
                </div>
              </div>

              <div className="pagination-right">
                <div className="pagination-info">Page {page} of {data.totalPages}</div>
                <div className="pagination-buttons">
                  <button onClick={() => setPage(1)} disabled={page === 1}>«</button>
                  <button onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
                  <div className="page-numbers">
                    {Array.from({ length: data.totalPages }, (_, i) => i + 1).map(p => {
                      if (p === 1 || p === data.totalPages || Math.abs(p - page) <= 1) {
                        return <button key={p} className={page === p ? "active" : ""} onClick={() => setPage(p)}>{p}</button>;
                      }
                      if (p === 2 || p === data.totalPages - 1) return <span key={p}>...</span>;
                      return null;
                    })}
                  </div>
                  <button onClick={() => setPage(p => p + 1)} disabled={page === data.totalPages}>›</button>
                  <button onClick={() => setPage(data.totalPages)} disabled={page === data.totalPages}>»</button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
