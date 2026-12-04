import './DependencyPath.css';

function getStepRole(index, total) {
  if (index === 0) return 'Project root';
  if (index === total - 1) return 'Vulnerable dependency';
  if (index === 1) return 'Direct dependency';
  return 'Transitive dependency';
}

function DependencyPath({ path }) {
  if (!path || path.length === 0) {
    return null;
  }

  return (
    <ol className="dependency-path">
      {path.map((node, index) => {
        const isLast = index === path.length - 1;
        const role = getStepRole(index, path.length);

        return (
          <li
            key={`${node}-${index}`}
            className={`dependency-step ${isLast ? 'is-target' : ''}`}
            style={{ '--depth': index }}
          >
            <div className="dependency-node">
              <span className="dependency-role">{role}</span>
              <code className="dependency-name">{node}</code>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

export default DependencyPath;
