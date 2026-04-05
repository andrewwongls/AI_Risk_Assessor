# AI PM & Cybersecurity Learning Tool

An interactive learning platform to master PMI CPMAI (Project Management in AI), MITRE ATTACK, MITRE ATLAS, and MIST AI RMF—at their intersections. Designed to help you develop deep domain expertise and articulate complex concepts for hiring managers.

## 🎯 Features

- **Interactive Chat**: Ask freeform questions across all 4 domains; Claude AI contextualizes answers with multi-disciplinary insights
- **Concept Mapping**: Visually explore how domains connect; see relevant scenarios for your question
- **Multi-Domain Scenarios**: Real-world situations that require expertise across PMI CPMAI, MITRE ATTACK, MITRE ATLAS, and MIST
- **Quizzes & Assessment**: Test your knowledge with domain-specific questions; track weak areas
- **Progress Tracking**: Dashboard showing topics explored, quizzes taken, scenarios completed
- **Interview Prep Mode**: Practice your pitch with AI coaching; get feedback on multi-disciplinary thinking
- **Domain Focus Filters**: Narrow your learning to specific domains or explore all 4 together

## 📚 Domains Covered

### 1. **PMI CPMAI** - Project Management in AI
- Five process groups adapted for AI projects (Initiating, Planning, Executing, Monitoring, Closing)
- Ten knowledge areas: Integration, Scope, Resource, Risk, Stakeholder, Communication, Quality, Procurement, Financial, Governance
- Focus: Managing teams, timelines, budgets, and stakeholder expectations in AI development

### 2. **MITRE ATTACK** - Adversarial Tactics & Techniques
- 11 tactics & 50+ techniques targeting enterprise infrastructure
- Adapted for ML infrastructure threats (model serving, data pipelines, cloud platforms)
- Focus: Understanding attack lifecycle for defensive planning

### 3. **MITRE ATLAS** - AI-Specific Attack Framework
- 6 pillars of AI attacks: Initial Access, Resource Development, Model Training, Supply Chain, Operations
- Techniques: Adversarial examples, data poisoning, model extraction, trojan triggers, dependency poisoning
- Focus: ML-specific attack vectors and defenses

### 4. **MIST AI Risk Management Framework**
- 5 risk domains: Governance, Organizational, Technical, Operational, Data
- Risk categories covering model performance, robustness, fairness, compliance, infrastructure, monitoring
- Focus: Holistic risk assessment and mitigation across AI systems

### 5. **Intersections** - Multi-Domain Learning Scenarios
- 6 real-world scenarios showing how domains work together
- Conversation patterns for common situations
- Key takeaways on why multi-disciplinary expertise matters

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Claude API key (get one at [console.anthropic.com](https://console.anthropic.com))

### Installation

1. **Clone or navigate to the project**
```bash
cd ai-pm-cybersec
```

2. **Set up your Anthropic API key**
```bash
cp backend/.env.example backend/.env
# Edit backend/.env and add your ANTHROPIC_API_KEY
```

3. **Install dependencies**
```bash
npm install-all
```

This runs `npm install` in the root, backend, and frontend directories.

### Running Development Server

```bash
npm run dev
```

This starts:
- **Backend API**: http://localhost:3001 (Express + Claude API)
- **Frontend UI**: http://localhost:3000 (React + Vite, with hot reload)

Open http://localhost:3000 in your browser.

### Building for Production

```bash
npm run build
```

Outputs optimized frontend to `frontend/dist/` and backend ready for deployment.

## 📖 How to Use

### 1. **Chat Mode** (Default Tab)
- Type a question about any domain: "How do I manage risk in an AI project?"
- The tool detects relevant domains and provides multi-domain context
- Examples across domains show how concepts work together
- Follow-up suggestions help you go deeper

### 2. **Domain Filter** (Left Sidebar)
- Check boxes to focus on specific domains
- All chat responses will prioritize those domains
- Uncheck to explore all domains equally

### 3. **Progress Tab**
- Track topics explored, quizzes taken, scenarios completed
- Refresh to see updated stats

### 4. **Concepts Tab**
- See domain mapping for your last question
- View key concepts extracted from relevant domains
- Discover multi-domain scenarios related to your query

### 5. **Try These Questions**

**PMI CPMAI Focus:**
- "How do I manage a distributed AI team across time zones?"
- "What risks should I track in an AI model deployment?"

**MITRE ATTACK/ATLAS Focus:**
- "What's the difference between model poisoning and adversarial evasion?"
- "How do I defend against model extraction attacks?"

**MIST AI RMF Focus:**
- "How do I assess fairness risks in my ML model?"
- "What's a governance structure for responsible AI?"

**Multi-Domain (Intersections):**
- "Our model failed in production. How do I manage the incident and stakeholder communication?"
- "We discovered a compromised dependency in our ML pipeline. What's our response playbook?"
- "My hiring model shows gender bias. What's the business impact and technical fix?"

## 🏗️ Project Structure

```
ai-pm-cybersec/
├── backend/
│   ├── services/
│   │   ├── aiAgent.js          # Claude API wrapper + reasoning
│   │   └── conceptMapper.js    # Domain/concept mapping logic
│   ├── server.js               # Express API server
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatPanel.jsx
│   │   │   ├── DomainFilter.jsx
│   │   │   ├── LearningDashboard.jsx
│   │   │   └── ConceptMap.jsx
│   │   ├── styles/             # Component CSS
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── knowledge/
│   └── domains/
│       ├── pmi-cpmai.json      # PMI domain knowledge
│       ├── mitre-attack.json   # MITRE ATTACK framework
│       ├── mitre-atlas.json    # MITRE ATLAS (AI attacks)
│       ├── mist-ai-rmf.json    # MIST Risk Management
│       └── intersections.json  # Multi-domain scenarios
├── package.json                # Root monorepo config
└── README.md
```

## 🔑 Key API Endpoints

### Chat & Learning
- `POST /api/chat/message` - Stream chat response
- `POST /api/chat/scenario` - Generate multi-domain scenario
- `POST /api/chat/quiz` - Generate quiz questions
- `POST /api/chat/interview-prep` - Interview coaching

### Domains & Concepts
- `GET /api/domains` - List all domains
- `GET /api/domain/:domainId` - Get domain details
- `POST /api/map-query` - Map query to domains/concepts

### Progress
- `GET /api/progress` - Get learning progress
- `POST /api/progress/reset` - Clear conversation & reset

## 🎓 Learning Paths

### Path 1: PM → Security (From Project to Risk Management)
1. Start with PMI CPMAI: "What are the key responsibilities of an AI PM?"
2. Learn about risks: "What are the biggest risks in AI model development?"
3. Connect to security: "How do MITRE ATTACK & ATLAS risks affect my project timeline?"

### Path 2: Security → PM (From Threat to Management)
1. Start with MITRE ATLAS: "What are the top attack vectors on ML models?"
2. Learn defenses: "How do I build robustness into my model?"
3. Connect to management: "How do I communicate these risks to stakeholders?"

### Path 3: Deep Dive into Intersections
1. Ask: "Our model is failing. How do I diagnose, respond, and remediate?"
2. Explore scenario: "Security incident + PM incident response + governance"
3. Learn all 4 domains in context

## 💡 Tips for Interview Preparation

1. **Use Domain Filters**: Focus on one domain at a time to build depth
2. **Take Quizzes**: Test yourself on each domain; retake weak areas
3. **Complete Scenarios**: Practice articulating complex situations
4. **Use Interview Prep Mode**: Record your answer, get feedback
5. **Review Progress**: Note topics you've explored; prepare talking points
6. **Ask Open-Ended Questions**: "How would a domain expert think about...?"

## 🔐 Security & Privacy

- Backend API requires `ANTHROPIC_API_KEY` in `.env` (never commit this)
- Frontend communicates only with your local/deployed backend
- Conversations are processed by Claude API (Anthropic's privacy policy applies)
- No data is stored permanently (localStorage used for UI state only)

## 🚀 Deployment

### Local Docker (Coming Soon)
```bash
docker-compose up
```

### Cloud Deployment
- **Frontend**: Deploy `frontend/dist/` to Vercel, Netlify, or S3 + CloudFront
- **Backend**: Deploy to AWS Lambda + API Gateway, Heroku, Railway, or any Node.js host
- Set backend URL in frontend `.env` or via proxying in reverse proxy

### Environment Variables for Production
- `ANTHROPIC_API_KEY`: Your Anthropic API key
- `PORT`: Backend port (default 3001)
- `NODE_ENV`: Set to `production`

## 📝 Example Conversation

**You:** "How should I structure my AI project team?"

**Tool:** 
> *Maps to: PMI CPMAI primary, MITRE ATLAS & MIST secondary*
>
> Based on PMI CPMAI best practices, you need:
> 1. **Core Roles**: PM (overall), ML Lead (technical), Data Lead (data quality), Sec Lead (threat modeling)
> 2. **Key Consideration**: Your PM needs to understand MITRE ATLAS threats—adversarial attacks, data poisoning, supply chain compromises—so you can plan mitigations into sprints
> 3. **Multi-Disciplinary**: The team structure itself is a governance control (MIST risk domain)
>
> **Related scenario**: "Model Security Incident Response" shows how pm, security, and ML teams coordinate during crisis

---

**You:** "Tell me about model poisoning attacks"

**Tool:**
> *Maps to: MITRE ATLAS primary, MIST & CPMAI secondary*
>
> Model poisoning (MITRE ATLAS T0006) is an attack on training data to introduce backdoors:
> - **Clean-label poisoning**: Attacker adds subtle patterns to benign training samples, hard to detect
> - **Targeted poisoning**: Specific misclassification for target samples (e.g., stop sign → speed limit)
> - **Untargeted poisoning**: General model degradation
>
> **Mitigation (MIST)**: Data validation, robust training methods, behavioral testing
> **Project Management**: Build data quality gates into your pipeline (CPMAI integration knowledge area)
> 
> **Real-world scenario**: Your company is using a pretrained model from open source. How do you vet it for data poisoning?

---

## 🤝 Contributing

This tool is a personal learning resource. Feel free to extend with:
- More domain knowledge (expand JSON files)
- Additional scenario examples
- New learning features (flashcards, mind maps, etc.)
- Cloud deployment templates

## 📖 References

- [PMI CPMAI Certification](https://www.pmi.org/)
- [MITRE ATTACK Framework](https://attack.mitre.org/)
- [MITRE ATLAS](https://atlas.mitre.org/)
- [MIST AI Risk Management Framework](https://www.nist.gov/ai-risk-framework)
- [Anthropic Claude API](https://docs.anthropic.com)

## ⚡ Performance Tips

- **First load**: ~2-3 seconds (API key verification + knowledge base loading)
- **Chat response**: ~3-5 seconds (Claude reasoning)
- **Streaming**: Responses appear incrementally in real-time
- **Offline mode**: Not supported (requires Claude API); consider fallback responses for demo mode

## 🐛 Troubleshooting

### Backend won't start
- Check `ANTHROPIC_API_KEY` is set in `backend/.env`
- Ensure port 3001 is not in use: `lsof -i :3001` (macOS/Linux) or `netstat -ano | findstr :3001` (Windows)
- Check Node version: `node --version` (requires 18+)

### Frontend shows errors
- Clear browser cache: Ctrl+Shift+Delete
- Check backend is running: `curl http://localhost:3001/api/health`
- Check network tab in DevTools for failed requests

### API responses are slow
- First request may be slower (~5-10 seconds) due to API latency
- Consider adding caching for frequently asked questions (future improvement)

### "ANTHROPIC_API_KEY" error
- Ensure the `.env` file exists in the `backend/` folder
- Ensure the key is correctly formatted (starts with "sk-ant-")
- Restart backend after updating `.env`

## 📞 Support

For issues or questions:
1. Check this README
2. Review the code comments in `backend/services/`
3. Test with example queries provided above
4. Refer to original domain documentation (PMI, MITRE, NIST)

---

**Ready to learn?** Run `npm run dev` and start asking questions! 🚀
