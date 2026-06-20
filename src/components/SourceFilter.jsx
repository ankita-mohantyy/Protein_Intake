import { useState } from 'react';
import { proteinSources } from '../utils/proteinData';
import '../styles/SourceFilter.css';

export function SourceFilter({ excludedSources, onExcludedSourcesChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleSource = (sourceName) => {
    if (excludedSources.includes(sourceName)) {
      onExcludedSourcesChange(excludedSources.filter(name => name !== sourceName));
    } else {
      onExcludedSourcesChange([...excludedSources, sourceName]);
    }
  };

  const toggleAll = () => {
    if (excludedSources.length === proteinSources.length) {
      onExcludedSourcesChange([]);
    } else {
      onExcludedSourcesChange(proteinSources.map(source => source.name));
    }
  };

  const enabledCount = proteinSources.length - excludedSources.length;

  return (
    <div className="source-filter-container">
      <button 
        type="button"
        className="filter-toggle-btn"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span className="filter-icon">⚙️</span>
        <span className="filter-text">
          Dietary Preferences 
          <span className="enabled-count">({enabledCount}/{proteinSources.length} enabled)</span>
        </span>
        <span className={`toggle-arrow ${isExpanded ? 'expanded' : ''}`}>▼</span>
      </button>

      {isExpanded && (
        <div className="filter-panel">
          <div className="filter-header">
            <h3>Exclude Sources (Allergies/Intolerances)</h3>
            <button 
              type="button"
              className="toggle-all-btn"
              onClick={toggleAll}
            >
              {excludedSources.length === proteinSources.length ? 'Enable All' : 'Disable All'}
            </button>
          </div>

          <div className="sources-grid">
            {proteinSources.map((source) => (
              <label key={source.name} className="source-checkbox">
                <input
                  type="checkbox"
                  checked={!excludedSources.includes(source.name)}
                  onChange={() => toggleSource(source.name)}
                />
                <span className="source-label">
                  <span className="source-name">{source.name}</span>
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
