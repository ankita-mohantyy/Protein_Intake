import '../styles/ResultsList.css';

export function ResultsList({ results, targetProtein, currentIndex, onNext, onPrevious }) {
  if (results.length === 0) {
    return (
      <div className="no-results">
        <p>No combinations found for {targetProtein}g. Try a different target.</p>
      </div>
    );
  }

  const currentCombo = results[currentIndex];

  return (
    <div className="results-container">
      <h2 className="results-title">Protein Combinations for {targetProtein}g</h2>
      <div className="pagination-info">
        <span className="combo-counter">Option {currentIndex + 1} of {results.length}</span>
      </div>
      
      <div className="single-result">
        <div className="result-card">
          <h3 className="combo-number">Option {currentIndex + 1}</h3>
          <div className="combo-items">
            {currentCombo.map((source, idx) => (
              <div key={idx} className="combo-item">
                <span className="item-name">{source.name}</span>
                <span className="item-protein">{source.protein}g</span>
                <span className="item-serving">({source.serving})</span>
              </div>
            ))}
          </div>
          <div className="combo-total">
            Total: {currentCombo.reduce((sum, item) => sum + item.protein, 0)}g
          </div>
        </div>
      </div>

      <div className="pagination-controls">
        <button 
          className="nav-btn prev-btn" 
          onClick={onPrevious}
          disabled={currentIndex === 0}
        >
          ← Previous
        </button>
        <button 
          className="nav-btn next-btn" 
          onClick={onNext}
          disabled={currentIndex === results.length - 1}
        >
          Next →
        </button>
      </div>
    </div>
  );
}
