import React, { useState, useEffect } from 'react';
import '../styles/DomainFilter.css';

export default function DomainFilter({ selectedDomains, onSelectionChange }) {
  const [domains, setDomains] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDomains();
  }, []);

  const fetchDomains = async () => {
    try {
      const response = await fetch('/api/domains');
      const data = await response.json();
      if (data.success) {
        setDomains(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch domains:', error);
    }
    setLoading(false);
  };

  const handleToggle = (domainId) => {
    const updated = selectedDomains.includes(domainId)
      ? selectedDomains.filter(d => d !== domainId)
      : [...selectedDomains, domainId];
    onSelectionChange(updated);
  };

  if (loading) return <div className="domain-filter">Loading domains...</div>;

  return (
    <div className="domain-filter">
      <h3>Focus Domains</h3>
      <p className="hint">Select domains to focus your learning</p>

      <div className="domain-list">
        {domains.map(domain => (
          <label key={domain.id} className="domain-checkbox">
            <input
              type="checkbox"
              checked={selectedDomains.includes(domain.id)}
              onChange={() => handleToggle(domain.id)}
            />
            <div className="domain-info">
              <span className="domain-name">{domain.name}</span>
              <span className="domain-desc">{domain.description}</span>
            </div>
          </label>
        ))}
      </div>

      <button 
        className="clear-btn"
        onClick={() => onSelectionChange([])}
      >
        Clear Selection
      </button>
    </div>
  );
}
