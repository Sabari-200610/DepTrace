import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './ScanPage.css';

const STEPS = [
  {
    number: '1',
    title: 'Generate report locally',
    description: 'Run Maven dependency tree or export metadata in your local environment.',
  },
  {
    number: '2',
    title: 'Upload metadata',
    description: 'Select the generated .json or .txt dependency report file.',
  },
  {
    number: '3',
    title: 'View risks',
    description: 'Inspect vulnerable libraries, transitive paths, and upgrade versions.',
  },
];

function ScanPage() {
  const [selectedFileName, setSelectedFileName] = useState('');
  const navigate = useNavigate();

  const handleFileChange = (event) => {
    const file = event.target.files && event.target.files[0];
    setSelectedFileName(file ? file.name : '');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    navigate('/results');
  };

  return (
    <main className="page scan-page">
      <div className="container scan-container">
        <section className="scan-hero">
          <h1 className="scan-title">DepTrace</h1>
          <p className="scan-tagline">
            Trace how vulnerable libraries enter your Java project.
          </p>
        </section>

        <section className="scan-card" aria-label="Dependency report upload">
          <form onSubmit={handleSubmit} className="scan-form">
            <label htmlFor="report-file" className="file-picker">
              <input
                id="report-file"
                type="file"
                accept=".json,.txt"
                onChange={handleFileChange}
                className="file-input"
              />
              <span className="file-picker-title">
                {selectedFileName
                  ? selectedFileName
                  : 'Choose a dependency report (.json or .txt)'}
              </span>
              <span className="file-picker-hint">
                {selectedFileName
                  ? 'File selected (visual preview only — sample data will be shown)'
                  : 'Click to browse, or click Analyze to preview with sample data'}
              </span>
            </label>

            <div className="scan-actions">
              <span className="sample-pill">Sample data mode</span>
              <button type="submit" className="analyze-button">
                Analyze
              </button>
            </div>
          </form>
        </section>

        <p className="privacy-note">
          Your source code is never uploaded. Only dependency metadata is analyzed.
        </p>

        <section className="how-it-works" aria-labelledby="how-it-works-heading">
          <h2 id="how-it-works-heading" className="section-heading">
            How it works
          </h2>
          <div className="steps-grid">
            {STEPS.map((step) => (
              <div key={step.number} className="step-card">
                <span className="step-number">{step.number}</span>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default ScanPage;
