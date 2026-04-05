import Anthropic from '@anthropic-ai/sdk';
import conceptMapper from './conceptMapper.js';

const client = new Anthropic();

class AIAgent {
  constructor() {
    this.conversationHistory = [];
    this.userProgress = {
      topicsExplored: new Set(),
      quizzesTaken: [],
      scenariosCompleted: []
    };
  }

  /**
   * Build system prompt that embeds all domain knowledge and context
   */
  buildSystemPrompt(primaryDomain, relevantDomains) {
    const domainContext = relevantDomains
      .map(d => {
        const domain = conceptMapper.getDomain(d);
        return `${domain.name}: ${domain.description}`;
      })
      .join('\n\n');

    return `You are an expert coach helping someone learn at the intersection of AI Project Management (PMI CPMAI), AI Cybersecurity (MITRE ATTACK), AI Attack Frameworks (MITRE ATLAS), and AI Risk Management (MIST AI RMF).

Your role:
1. Answer questions clearly and concisely across these domains
2. Provide real-world examples that show how domains interconnect
3. Suggest related concepts the user should explore
4. Help the user build mental models for interviewing and domain expertise
5. Challenge surface-level thinking with nuanced insights
6. Be encouraging but honest about complexity

Current learning context:
- Primary domain of focus: ${primaryDomain}
- Relevant supporting domains: ${relevantDomains.join(', ')}
- User is preparing for domain expert articulation and hiring manager interviews

Domain Overview:
${domainContext}

When answering:
- Start with a clear, direct answer
- Provide 1-2 concrete examples
- Highlight intersection points with other domains if relevant
- Suggest a follow-up question to deepen understanding
- Use bullet points for clarity
- Never assume the user knows jargon - explain terms when first used

Your goal is to help the user build a mental model of how these domains work together in practice.`;
  }

  /**
   * Send streaming message to Claude
   */
  async *streamMessage(userMessage, primaryDomain, relevantDomains) {
    const systemPrompt = this.buildSystemPrompt(primaryDomain, relevantDomains);

    // Add context about the mapped concepts
    const concepts = conceptMapper.mapQuery(userMessage);
    const contextMsg = `[CONTEXT: This question relates to: ${concepts.relevantDomains.join(', ')}. 
Key concepts: ${concepts.concepts.map(c => c.concept).join(', ')}]

User question: ${userMessage}`;

    // Add to conversation history
    this.conversationHistory.push({
      role: 'user',
      content: contextMsg
    });

    // Track topic exploration (for progress)
    concepts.relevantDomains.forEach(d => this.userProgress.topicsExplored.add(d));

    // Stream response from Claude
    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1500,
      system: systemPrompt,
      messages: this.conversationHistory,
      stream: true
    });

    let fullResponse = '';

    for await (const event of response) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        const text = event.delta.text;
        fullResponse += text;
        yield text;
      }
    }

    // Add assistant response to history
    this.conversationHistory.push({
      role: 'assistant',
      content: fullResponse
    });
  }

  /**
   * Generate a multi-domain scenario
   */
  async generateScenario(difficulty = 'medium', domains = null) {
    const intersections = conceptMapper.domains['intersections'];
    if (!intersections) throw new Error('Intersections domain not loaded');

    let scenarios = intersections.multiDomainScenarios;

    if (domains && domains.length > 0) {
      scenarios = scenarios.filter(s => 
        domains.some(d => s.domains.includes(d))
      );
    }

    if (scenarios.length === 0) {
      scenarios = intersections.multiDomainScenarios;
    }

    const scenario = scenarios[Math.floor(Math.random() * scenarios.length)];
    this.userProgress.scenariosCompleted.push(scenario.scenarioId);

    return {
      id: scenario.scenarioId,
      title: scenario.title,
      description: scenario.description,
      domains: scenario.domains,
      question: scenario.questionToAsk,
      difficulty
    };
  }

  /**
   * Generate quiz questions
   */
  async generateQuiz(domainId, difficulty = 'medium', numQuestions = 5) {
    const domain = conceptMapper.getDomain(domainId);
    if (!domain) throw new Error(`Domain ${domainId} not found`);

    const systemPrompt = `You are a quiz generator for domain experts preparing for interviews. 
Generate ${numQuestions} quiz questions about: ${domain.name}

Format your response as a JSON array of quiz question objects with this structure:
[
  {
    "id": "q1",
    "question": "Question text",
    "options": ["A", "B", "C", "D"],
    "correctAnswer": 0,
    "explanation": "Why this is correct",
    "difficulty": "${difficulty}"
  }
]

Focus on conceptual understanding, not trivia. Questions should be suitable for someone preparing to discuss this with a hiring manager.`;

    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 2000,
      system: systemPrompt,
      messages: [
        {
          role: 'user',
          content: `Generate quiz for ${domain.name} at ${difficulty} level`
        }
      ]
    });

    try {
      const content = response.content[0].type === 'text' ? response.content[0].text : '[]';
      const jsonMatch = content.match(/\[[\s\S]*\]/);
      const questions = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

      this.userProgress.quizzesTaken.push({
        domainId,
        timestamp: new Date(),
        difficulty
      });

      return questions;
    } catch (e) {
      console.error('Error parsing quiz response:', e);
      return [];
    }
  }

  /**
   * Interview prep mode - practice behavioral questions
   */
  async *interviewPrepMode(userAnswer) {
    const systemPrompt = `You are an interview coach preparing someone for technical PM/Security interviews focused on AI systems.

The candidate just provided an answer to an interview question. Your job:
1. Provide constructive feedback (be encouraging but direct)
2. Highlight what they did well
3. Suggest how to incorporate multi-disciplinary thinking (PMI CPMAI + MITRE ATTACK/ATLAS + MIST)
4. Offer a reframed answer that emphasizes these intersections
5. Ask 1 follow-up question to deepen their thinking

Be concise but insightful. Help them articulate like a domain expert, not a junior.`;

    const messages = [
      {
        role: 'user',
        content: `I was asked: "Tell us about a time you managed risk in a technical project." Here's my answer: "${userAnswer}"\n\nProvide feedback and coaching.`
      }
    ];

    const response = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1000,
      system: systemPrompt,
      messages,
      stream: true
    });

    for await (const event of response) {
      if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
        yield event.delta.text;
      }
    }
  }

  /**
   * Get learning progress
   */
  getProgress() {
    return {
      topicsExplored: Array.from(this.userProgress.topicsExplored),
      quizzesTaken: this.userProgress.quizzesTaken.length,
      scenariosCompleted: this.userProgress.scenariosCompleted.length,
      conversationTurns: Math.floor(this.conversationHistory.length / 2)
    };
  }

  /**
   * Clear conversation (start fresh)
   */
  clearConversation() {
    this.conversationHistory = [];
  }
}

export default AIAgent;
