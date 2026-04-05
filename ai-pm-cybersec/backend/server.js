import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import AIAgent from './services/aiAgent.js';
import conceptMapper from './services/conceptMapper.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize AI agent (one per session - in production, use session management)
const agent = new AIAgent();

// ============ ENDPOINTS ============

/**
 * GET /api/domains
 * Get list of all domains
 */
app.get('/api/domains', (req, res) => {
  try {
    const domains = conceptMapper.getAllDomains();
    res.json({ success: true, data: domains });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/domain/:domainId
 * Get detailed domain information
 */
app.get('/api/domain/:domainId', (req, res) => {
  try {
    const domain = conceptMapper.getDomain(req.params.domainId);
    if (!domain) {
      return res.status(404).json({ success: false, error: 'Domain not found' });
    }
    res.json({ success: true, data: domain });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/chat/message
 * Stream chat message response
 * Body: { message: string, domains?: string[] }
 */
app.post('/api/chat/message', async (req, res) => {
  try {
    const { message, domains } = req.body;
    if (!message) {
      return res.status(400).json({ success: false, error: 'Message required' });
    }

    // Map the query to domains
    const mapping = conceptMapper.mapQuery(message);
    const relevantDomains = domains || mapping.relevantDomains;
    const primaryDomain = domains?.[0] || mapping.primaryDomain;

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    // Stream the response
    try {
      for await (const chunk of agent.streamMessage(message, primaryDomain, relevantDomains)) {
        res.write(`data: ${JSON.stringify({ type: 'text', content: chunk })}\n\n`);
      }
      res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
      res.end();
    } catch (streamError) {
      console.error('Streaming error:', streamError);
      res.write(`data: ${JSON.stringify({ type: 'error', error: streamError.message })}\n\n`);
      res.end();
    }
  } catch (error) {
    console.error('Chat error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/chat/scenario
 * Generate a multi-domain scenario
 * Body: { difficulty?: 'easy'|'medium'|'hard', domains?: string[] }
 */
app.post('/api/chat/scenario', async (req, res) => {
  try {
    const { difficulty = 'medium', domains } = req.body;

    const scenario = await agent.generateScenario(difficulty, domains);
    res.json({ success: true, data: scenario });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/chat/quiz
 * Generate quiz questions for a domain
 * Body: { domainId: string, difficulty?: 'easy'|'medium'|'hard', numQuestions?: number }
 */
app.post('/api/chat/quiz', async (req, res) => {
  try {
    const { domainId, difficulty = 'medium', numQuestions = 5 } = req.body;
    if (!domainId) {
      return res.status(400).json({ success: false, error: 'domainId required' });
    }

    const questions = await agent.generateQuiz(domainId, difficulty, numQuestions);
    res.json({ success: true, data: questions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/chat/interview-prep
 * Get interview coaching feedback
 * Body: { userAnswer: string }
 */
app.post('/api/chat/interview-prep', async (req, res) => {
  try {
    const { userAnswer } = req.body;
    if (!userAnswer) {
      return res.status(400).json({ success: false, error: 'userAnswer required' });
    }

    // Set headers for streaming
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');

    for await (const chunk of agent.interviewPrepMode(userAnswer)) {
      res.write(`data: ${JSON.stringify({ type: 'text', content: chunk })}\n\n`);
    }
    res.write(`data: ${JSON.stringify({ type: 'done' })}\n\n`);
    res.end();
  } catch (error) {
    console.error('Interview prep error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * GET /api/progress
 * Get learning progress
 */
app.get('/api/progress', (req, res) => {
  try {
    const progress = agent.getProgress();
    res.json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/progress/reset
 * Reset conversation and progress
 */
app.post('/api/progress/reset', (req, res) => {
  try {
    agent.clearConversation();
    res.json({ success: true, message: 'Progress reset' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

/**
 * POST /api/map-query
 * Map a query to relevant domains and concepts
 * Body: { query: string }
 */
app.post('/api/map-query', (req, res) => {
  try {
    const { query } = req.body;
    if (!query) {
      return res.status(400).json({ success: false, error: 'Query required' });
    }

    const mapping = conceptMapper.mapQuery(query);
    res.json({ success: true, data: mapping });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', domains: Object.keys(conceptMapper.domains) });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 AI PM & Cybersec Learning Backend running on http://localhost:${PORT}`);
  console.log(`📚 Domains loaded: ${Object.keys(conceptMapper.domains).join(', ')}`);
});
