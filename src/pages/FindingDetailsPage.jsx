import { Link, useParams } from 'react-router-dom';
import mockScan from '../data/mockScan.json';
import SeverityBadge from '../components/SeverityBadge';
import DependencyPath from '../components/DependencyPath';
import './FindingDetailsPage.css';

function FindingDetailsPage() {
  const { id } = useParams();
  const finding = mockScan.findings.find((item) => item.id === id);

  if (!finding) {
    return (
      <main className="page details-page">
        <div className="container details-container">
          <Link to="/results" className="back-link">
            &larr; Back to results
          </Link>
          <div className="details-card">
            <h1 className="details-title">Finding not found</h1>
            <p className="details-description">
              No sample vulnerability finding matches this identifier.
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="page details-page">
      <div className="container details-container">
        <div className="details-top-bar">
          <Link to="/results" className="back-link">
            &larr; Back to results
          </Link>
          <span className="sample-badge">Sample data</span>
        </div>

        <section className="details-card">
          <div className="details-header">
            <div className="details-heading">
              <h1 className="details-title">
                <code>{finding.library}</code>
              </h1>
              <div className="details-meta">
                <span>
                  Version: <code>{finding.version}</code>
                </span>
                <span className="meta-divider" aria-hidden="true">
                  &middot;
                </span>
                <span>
                  Vulnerability: <code>{finding.vulnId}</code>
                </span>
                <span className="meta-divider" aria-hidden="true">
                  &middot;
                </span>
                <span>Type: {finding.type}</span>
              </div>
            </div>
            <SeverityBadge severity={finding.severity} />
          </div>

          <p className="details-description">{finding.description}</p>
        </section>

        <section className="details-card" aria-labelledby="trace-heading">
          <h2 id="trace-heading" className="details-section-title">
            How this risk enters your project
          </h2>
          <p className="details-section-subtitle">
            Dependency resolution path from your application to the affected library:
          </p>
          <DependencyPath path={finding.path} />
        </section>

        <section className="details-card action-card" aria-labelledby="action-heading">
          <h2 id="action-heading" className="details-section-title">
            Suggested action
          </h2>
          <p className="action-recommendation">
            Upgrade <code>{finding.library}</code> to version{' '}
            <strong>
              <code>{finding.fixedVersion}</code>
            </strong>{' '}
            or later
            {finding.type === 'Transitive'
              ? ' (or update the direct parent dependency that pulls it in).'
              : '.'}
          </p>
          <p className="action-disclaimer">
            <em>A vulnerable dependency does not prove the application is exploitable.</em>
          </p>
        </section>
      </div>
    </main>
  );
}

export default FindingDetailsPage;
