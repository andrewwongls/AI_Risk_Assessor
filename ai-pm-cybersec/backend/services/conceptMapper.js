import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class ConceptMapper {
  constructor() {
    this.domains = {};
    this.loadDomains();
  }

  loadDomains() {
    const domainsDir = path.join(__dirname, '../../knowledge/domains');
    const domainFiles = fs.readdirSync(domainsDir).filter(f => f.endsWith('.json'));
    
    domainFiles.forEach(file => {
      const filePath = path.join(domainsDir, file);
      const data = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
      this.domains[data.domainId] = data;
    });
  }

  /**
   * Map a user query to relevant domains and concepts
   * Returns: { primaryDomain, relevantDomains, concepts, intersections }
   */
  mapQuery(userQuery) {
    const queryLower = userQuery.toLowerCase();
    const domainsHit = {
      'pmi-cpmai': 0,
      'mitre-attack': 0,
      'mitre-atlas': 0,
      'mist-ai-rmf': 0
    };

    // Keywords for each domain
    const keywordMap = {
      'pmi-cpmai': ['pm', 'project', 'stakeholder', 'team', 'communication', 'scope', 'resource', 'time', 'schedule', 'budget', 'integration', 'quality', 'risk management', 'governance', 'risk acceptance'],
      'mitre-attack': ['attack', 'tactics', 'techniques', 'reconnaissance', 'initial access', 'execution', 'persistence', 'privilege escalation', 'defense evasion', 'discovery', 'lateral movement', 'collection', 'exfiltration', 'impact', 'incident'],
      'mitre-atlas': ['adversarial', 'poisoning', 'evasion', 'extraction', 'backdoor', 'trojan', 'model attack', 'data poisoning', 'model theft', 'robustness', 'trigger', 'supply chain', 'ml attack', 'model security'],
      'mist-ai-rmf': ['risk', 'governance', 'fairness', 'bias', 'compliance', 'regulatory', 'monitoring', 'incident response', 'drift', 'explainability', 'privacy', 'infrastructure', 'organizational risk', 'data quality']
    };

    // Score each domain by keyword hits
    Object.entries(keywordMap).forEach(([domain, keywords]) => {
      keywords.forEach(keyword => {
        if (queryLower.includes(keyword)) {
          domainsHit[domain] += 1;
        }
      });
    });

    // Rank domains by score
    const sortedDomains = Object.entries(domainsHit)
      .sort(([, a], [, b]) => b - a)
      .map(([domain]) => domain)
      .filter(d => domainsHit[d] > 0);

    const primaryDomain = sortedDomains[0] || 'intersections';
    const relevantDomains = sortedDomains.slice(0, 3);

    // Collect relevant concepts from matched domains
    const concepts = this.extractConcepts(relevantDomains, queryLower);

    // Identify intersections
    const intersections = this.findIntersections(relevantDomains);

    return {
      primaryDomain,
      relevantDomains,
      concepts,
      intersections,
      confidenceScore: Math.min(domainsHit[primaryDomain] / 5, 1) // Normalize to 0-1
    };
  }

  /**
   * Extract concepts from domains that match the query
   */
  extractConcepts(domains, queryLower) {
    const concepts = [];

    domains.forEach(domainId => {
      const domain = this.domains[domainId];
      if (!domain) return;

      // Search through domain frameworks and terms
      if (domain.frameworks) {
        domain.frameworks.forEach(fw => {
          fw.concepts?.forEach(concept => {
            const match = concept.name.toLowerCase().includes(queryLower.slice(0, 10)) ||
                         concept.definition.toLowerCase().includes(queryLower);
            if (match) {
              concepts.push({
                domain: domainId,
                framework: fw.name,
                concept: concept.name,
                definition: concept.definition,
                examples: concept.examples
              });
            }
          });
        });
      }

      // Search through matrix/pillars/risk domains
      if (domain.matrix) {
        domain.matrix.forEach(tactic => {
          tactic.techniques?.forEach(tech => {
            const match = tech.name.toLowerCase().includes(queryLower) ||
                         tech.definition.toLowerCase().includes(queryLower);
            if (match) {
              concepts.push({
                domain: domainId,
                framework: tactic.tacticName,
                concept: tech.name,
                definition: tech.definition,
                examples: tech.examples
              });
            }
          });
        });
      }

      if (domain.pillars) {
        domain.pillars.forEach(pillar => {
          pillar.riskCategories?.forEach(cat => {
            cat.risks?.forEach(risk => {
              const match = risk.title.toLowerCase().includes(queryLower) ||
                           risk.definition.toLowerCase().includes(queryLower);
              if (match) {
                concepts.push({
                  domain: domainId,
                  framework: pillar.pillarName,
                  concept: risk.title,
                  definition: risk.definition,
                  examples: risk.examples
                });
              }
            });
          });
        });
      }
    });

    return concepts.slice(0, 5); // Limit to top 5 matches
  }

  /**
   * Find intersection patterns between domains
   */
  findIntersections(domains) {
    if (domains.length < 2) return [];

    const intersectionDomain = this.domains['intersections'];
    if (!intersectionDomain) return [];

    const relevantScenarios = intersectionDomain.multiDomainScenarios.filter(scenario => {
      const scenarioDomains = scenario.domains;
      // Check if this scenario involves the queried domains
      return domains.some(d => scenarioDomains.includes(d));
    });

    return relevantScenarios.map(s => ({
      title: s.title,
      description: s.description,
      domains: s.domains,
      questionToAsk: s.questionToAsk,
      keyInsights: s.keyInsights
    }));
  }

  /**
   * Get all domains metadata
   */
  getAllDomains() {
    return Object.keys(this.domains).map(id => ({
      id,
      name: this.domains[id].name,
      description: this.domains[id].description
    }));
  }

  /**
   * Get domain details
   */
  getDomain(domainId) {
    return this.domains[domainId] || null;
  }
}

export default new ConceptMapper();
