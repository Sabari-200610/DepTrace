import './SeverityBadge.css';

function SeverityBadge({ severity }) {
  const normalized = (severity || 'low').toLowerCase();

  return (
    <span className={`severity-badge severity-${normalized}`}>
      <span className="severity-dot" aria-hidden="true" />
      {severity}
    </span>
  );
}

export default SeverityBadge;
