import { useState } from 'react';
import { SourceFilter } from './SourceFilter';
import '../styles/InputForm.css';

export function InputForm({ onSubmit, excludedSources, onExcludedSourcesChange }) {
  const [targetProtein, setTargetProtein] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (targetProtein && Number(targetProtein) > 0) {
      onSubmit(Number(targetProtein));
      setTargetProtein('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="input-form">
      <SourceFilter 
        excludedSources={excludedSources}
        onExcludedSourcesChange={onExcludedSourcesChange}
      />
      <div className="input-wrapper">
        <input
          type="number"
          value={targetProtein}
          onChange={(e) => setTargetProtein(e.target.value)}
          placeholder="Enter Your Protein Target in Grams"
          className="protein-input"
        />
        <button type="submit" className="search-btn">
          🔍
        </button>
      </div>
    </form>
  );
}
