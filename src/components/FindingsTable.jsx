import { Link } from 'react-router-dom';
import SeverityBadge from './SeverityBadge';
import './FindingsTable.css';

function FindingsTable({ findings }) {
  if (!findings.length) {
    return (
      <div className="findings-empty">
        No findings match the selected severity filter.
      </div>
    );
  }

  return (
    <div className="findings-table-wrapper">
      <table className="findings-table">
        <thead>
          <tr>
            <th>Library</th>
            <th>Version</th>
            <th>Type</th>
            <th>Severity</th>
            <th>Vulnerability ID</th>
            <th className="col-action">Details</th>
          </tr>
        </thead>
        <tbody>
          {findings.map((finding) => (
            <tr key={finding.id}>
              <td data-label="Library" className="cell-library">
                <code>{finding.library}</code>
              </td>
              <td data-label="Version" className="cell-mono">
                {finding.version}
              </td>
              <td data-label="Type">
                <span className="type-label">{finding.type}</span>
              </td>
              <td data-label="Severity">
                <SeverityBadge severity={finding.severity} />
              </td>
              <td data-label="Vulnerability ID" className="cell-mono">
                {finding.vulnId}
              </td>
              <td data-label="Details" className="col-action">
                <Link to={`/results/${finding.id}`} className="details-link">
                  View details
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default FindingsTable;
