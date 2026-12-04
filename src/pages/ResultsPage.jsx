import { useState } from 'react';
import mockScan from '../data/mockScan.json';
import SummaryCard from '../components/SummaryCard';
import SeverityBadge from '../components/SeverityBadge';
import FindingsTable from '../components/FindingsTable';
import './ResultsPage.css';

const SEVERITY_ORDER = ['Critical', 'High', 'Medium', 'Low'];
const FILTER_OPTIONS = ['All', ...SEVERITY_ORDER];

function getHighestSeverity(findings) {
  for (const level of SEVERITY_ORDER) {
    if (findings.some((item) => item.severity === level)) {
      return level;
    }
  }
  return 'Low';
}

function ResultsPage() {
  const [selectedSeverity, setSelectedSeverity] = useState('All');
  const { projectName, totalDependencies, findings } = mockScan;

  const transitiveCount = findings.filter(
    (item) => item.type === 'Transitive'
  ).length;
  const highestSeverity = getHighestSeverity(findings);

  const filteredFindings =
    selectedSeverity === 'All'
      ? findings
      : findings.filter((item) => item.severity === selectedSeverity);

  return (
    <main className="page results-page">
      <div className="container">
        <div className="results-header">
          <div>
            <div className="results-title-row">
              <h1 className="page-title">Scan Results</h1>
              <span className="sample-badge">Sample data</span>
            </div>
            <p className="results-subtitle">
              Maven dependency report for <code>{projectName}</code>
            </p>
          </div>
        </div>

        <section className="summary-grid" aria-label="Scan summary">
          <SummaryCard label="Total dependencies" value={totalDependencies} />
          <SummaryCard label="Vulnerable" value={findings.length} />
          <SummaryCard label="Transitive risks" value={transitiveCount} />
          <SummaryCard label="Highest severity">
            <SeverityBadge severity={highestSeverity} />
          </SummaryCard>
        </section>

        <section className="findings-section" aria-label="Vulnerability findings">
          <div className="filter-bar">
            <span className="filter-label">Filter by severity:</span>
            <div className="filter-chips" role="group" aria-label="Severity filter">
              {FILTER_OPTIONS.map((option) => {
                const count =
                  option === 'All'
                    ? findings.length
                    : findings.filter((item) => item.severity === option).length;

                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedSeverity(option)}
                    className={`filter-chip ${
                      selectedSeverity === option ? 'is-selected' : ''
                    }`}
                    aria-pressed={selectedSeverity === option}
                  >
                    {option}
                    <span className="filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <FindingsTable findings={filteredFindings} />
        </section>
      </div>
    </main>
  );
}

export default ResultsPage;
