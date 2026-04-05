import React, { useState, useEffect } from 'react';
import '../styles/ConceptMap.css';

export default function ConceptMap({ userQuery }) {
  const [mapping, setMapping] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userQuery && userQuery.trim().length > 5) {
      mapQuery(userQuery);
    }
  }, [userQuery]);

  const mapQuery = async (query) => {
    setLoading(true);
    try {
      const response = await fetch('/api/map-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });

      const data = await response.json();
      if (data.success) {
        setMapping(data.data);
      }
    } catch (error) {
      console.error('Failed to map query:', error);
    }
    setLoading(false);
  };

  if (!mapping) return <div className="concept-map">Concept connections will appear here</div>;

  return (
    <div className="concept-map">
      <h3>Concept Map</h3>

      <div className="mapping-info">
        <div className="primary-domain">
          <h4>Primary Domain</h4>
          <div className="domain-badge primary">{mapping.primaryDomain}</div>
          <div className="confidence">Confidence: {Math.round(mapping.confidenceScore * 100)}%</div>
        </div>

        <div className="relevant-domains">
          <h4>Related Domains</h4>
          <div className="domain-list">
            {mapping.relevantDomains.map(d => (
              <span key={d} className="domain-badge">{d}</span>
            ))}
          </div>
        </div>
      </div>

      {mapping.concepts && mapping.concepts.length > 0 && (
        <div className="concepts-section">
          <h4>Key Concepts</h4>
          <div className="concepts-list">
            {mapping.concepts.slice(0, 3).map((concept, idx) => (
              <div key={idx} className="concept-item">
                <div className="concept-name">{concept.concept}</div>
                <div className="concept-domain">{concept.domain}</div>
                <div className="concept-def">{concept.definition.substring(0, 80)}...</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {mapping.intersections && mapping.intersections.length > 0 && (
        <div className="intersections-section">
          <h4>Multi-Domain Scenarios</h4>
          <div className="intersection-items">
            {mapping.intersections.slice(0, 2).map((inter, idx) => (
              <div key={idx} className="intersection-item">
                <div className="intersection-title">{inter.title}</div>
                <div className="intersection-domains">
                  {inter.domains.map(d => (
                    <span key={d} className="tiny-badge">{d}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
