import React from "react";

const statusColors = {
  Pending: "#f0ad4e",
  Failed: "#d9534f",
  "In Progress": "#5bc0de",
  Cancelled: "#777",
  Completed: "#5cb85c",
};

const formatDate = (d) => d ? new Date(d).toLocaleString() : "-";

function JobTable({ jobs, loading, onSort, sortField, sortDirection }) {
  if (loading) return <div className="table-message">Loading...</div>;
  if (!jobs?.length) return <div className="table-message">No jobs found.</div>;

  const renderSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortDirection === "asc" ? " ▴" : " ▾";
  };

  return (
    <div className="table-wrapper">
      <table className="job-table">
        <thead>
          <tr>
            <th onClick={() => onSort("jobId")} className="sortable">
              Job ID {renderSortIcon("jobId")}
            </th>
            <th>Title</th>
            <th onClick={() => onSort("status")} className="sortable">
              Status {renderSortIcon("status")}
            </th>
            <th>Executed By</th>
            <th onClick={() => onSort("executedAt")} className="sortable">
              Started At {renderSortIcon("executedAt")}
            </th>
            <th>Finished At</th>
            <th>Duration (s)</th>
          </tr>
        </thead>
        <tbody>
          {jobs.map((job) => {
            const startedAt = job.timestamps?.startedAt;
            const finishedAt = job.finishedAt ||
              (startedAt && job.durationMs
                ? new Date(new Date(startedAt).getTime() + job.durationMs).toISOString()
                : null);

            return (
              <tr key={job.jobId}>
                <td>{job.jobId}</td>
                <td>{job.title}</td>
                <td>
                  <span className="status-badge" style={{ background: statusColors[job.status] || "#ccc" }}>
                    {job.status}
                  </span>
                </td>
                <td>{job.executedBy}</td>
                <td>{formatDate(startedAt)}</td>
                <td>{formatDate(finishedAt)}</td>
                <td>{Math.round((job.durationMs || 0) / 1000)}s</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default JobTable;
