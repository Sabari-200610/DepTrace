import './SummaryCard.css';

function SummaryCard({ label, value, children }) {
  return (
    <div className="summary-card">
      <span className="summary-card-label">{label}</span>
      <div className="summary-card-value">{children ?? value}</div>
    </div>
  );
}

export default SummaryCard;
