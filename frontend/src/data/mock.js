// All AI Security content mock data

export const NAV_SECTIONS = [
  { id: 'foundations', label: 'Foundations', icon: 'BookOpen' },
  { id: 'llm-pipeline', label: 'LLM Pipeline', icon: 'Cpu' },
  { id: 'transformer', label: 'Transformer Deep Dive', icon: 'BrainCircuit' },
  { id: 'evolution', label: 'Evolution', icon: 'GitBranch' },
  { id: 'attack-surface', label: 'Attack Surface', icon: 'Target' },
  { id: 'architecture', label: 'Enterprise Arch', icon: 'Network' },
  { id: 'attacks', label: 'Attack Patterns', icon: 'Zap' },
  { id: 'adversarial', label: 'Adversarial ML', icon: 'Crosshair' },
  { id: 'multimodal', label: 'Multi-modal Attacks', icon: 'Image' },
  { id: 'multiagent', label: 'Multi-Agent Security', icon: 'Users' },
  { id: 'owasp', label: 'OWASP Top 10', icon: 'ShieldAlert' },
  { id: 'arcanum', label: 'Arcanum Taxonomy', icon: 'Layers' },
  { id: 'mcp', label: 'MCP Security', icon: 'Plug' },
  { id: 'rag', label: 'RAG Security', icon: 'Database' },
  { id: 'supply-chain', label: 'Supply Chain', icon: 'Package' },
  { id: 'aarm', label: 'AARM Runtime', icon: 'Bot' },
  { id: 'redteam', label: 'Red Teaming', icon: 'Swords' },
  { id: 'metrics', label: 'Metrics & KPIs', icon: 'Activity' },
  { id: 'comparison', label: 'AI vs Traditional', icon: 'ArrowLeftRight' },
  { id: 'frameworks', label: 'Frameworks', icon: 'Scale' },
  { id: 'compliance', label: 'Compliance Playbook', icon: 'ClipboardCheck' },
  { id: 'threat-modeling', label: 'Threat Modeling', icon: 'Radar' },
  { id: 'incidents', label: 'Real Incidents', icon: 'AlertTriangle' },
  { id: 'risk-tool', label: 'Risk Assessment', icon: 'Gauge' },
  { id: 'defense', label: 'Defense Strategy', icon: 'Shield' },
  { id: 'glossary', label: 'Glossary', icon: 'BookMarked' },
  { id: 'about', label: 'About the Author', icon: 'User' },
  { id: 'credits', label: 'Credits & Copyright', icon: 'Copyright' },
];

export const STATS = [
  { value: '27', label: 'Sections' },
  { value: '10+', label: 'Attack Patterns' },
  { value: '7', label: 'Defense Layers' },
  { value: '6+', label: 'Frameworks' },
  { value: '9+', label: 'Real Incidents' },
];

export const GENERATIONS = [
  { n: 1, title: 'Rule-Based', period: '1950s–1990s', desc: 'Expert systems with hand-crafted rules. IF-THEN logic trees. Deterministic outputs.', security: 'Predictable, easy to audit, no learning-based attacks.', tint: 'slate' },
  { n: 2, title: 'Machine Learning', period: '2000s–2010s', desc: 'Statistical learning from data. SVMs, Random Forests, Gradient Boosting.', security: 'Adversarial examples, data poisoning, model inversion.', tint: 'sky' },
  { n: 3, title: 'Deep Learning', period: '2012–2020', desc: 'Multi-layer neural networks. CNNs, RNNs, Transformers.', security: 'Black-box nature, transfer attacks, backdoor triggers.', tint: 'violet' },
  { n: 4, title: 'Foundation Models', period: '2020–present', desc: 'Massive pre-trained models fine-tuned for tasks. GPT, Claude, Gemini, Llama.', security: 'Prompt injection, jailbreaks, RAG poisoning, tool abuse, supply chain.', tint: 'emerald' },
];

export const LLM_STAGES = [
  { id: 1, name: 'Tokenization', sub: 'BPE / SentencePiece', desc: 'Text is split into tokens. BPE or SentencePiece. A single word may be 1-5 tokens.', risk: 'Token smuggling attacks encode malicious payloads across tokens. Unicode normalization bypasses (homoglyphs, zero-width chars).' },
  { id: 2, name: 'Embeddings', sub: 'Token → Vector (d=4096)', desc: 'Tokens converted to dense vector representations (768-4096 dims) capturing semantic meaning.', risk: 'Embedding inversion attacks reconstruct input text. Adversarial embeddings. RAG poisoning via malicious documents.' },
  { id: 3, name: 'Transformer', sub: 'N× Self-Attention + FFN', desc: 'Self-attention computes relationships between all token pairs. Multi-head attention (12-96 heads).', risk: 'Attention manipulation via prompt injection overrides legitimate context. System prompt isolation can be broken.' },
  { id: 4, name: 'LM Head', sub: 'Logits → Probabilities', desc: 'Final layer projects logits to vocabulary probabilities. Sampling strategies (greedy, top-k, top-p).', risk: 'Logit manipulation. Sampling exploitation (top-k can surface harmful tokens). Output probability leakage.' },
  { id: 5, name: 'Output', sub: 'Generated Tokens', desc: 'The generated tokens streamed back to the user or downstream system.', risk: 'Improper output handling. Downstream injection (XSS, SQLi via unvalidated LLM outputs).' },
];

export const EVOLUTION_PHASES = [
  { phase: 1, name: 'Chatbots', desc: 'Single-turn Q&A systems (ChatGPT, Claude). Direct user→LLM interaction.', attacks: 'Prompt injection, jailbreaks', defenses: 'Input filtering, output guardrails', blast: 'Single conversation' },
  { phase: 2, name: 'RAG', desc: 'Retrieval-Augmented Generation. LLM queries external knowledge bases.', attacks: 'RAG poisoning, indirect injection', defenses: 'Document sanitization, source verification', blast: 'Knowledge base / all users' },
  { phase: 3, name: 'Agentic', desc: 'LLMs gain tools and autonomous action (function calling, code execution).', attacks: 'Tool abuse, plugin exploitation', defenses: 'Least-privilege tools, HITL', blast: 'Connected systems, data stores' },
  { phase: 4, name: 'MCP', desc: 'Model Context Protocol standardizes tool/service integration.', attacks: 'MCP injection, resource exhaustion, supply chain', defenses: 'MCP security scanning, sandboxing', blast: 'All connected MCP services' },
  { phase: 5, name: 'Multi-Agent', desc: 'Multiple LLM agents collaborate, delegate, and negotiate.', attacks: 'Agent-to-agent injection, cascade failures', defenses: 'Agent identity verification, cross-validation', blast: 'Entire agent network' },
];

export const ATTACK_SURFACES = [
  { id: 'S1', name: 'User Prompt', short: 'Entry point for all user interactions. Direct and indirect prompt injection.', tags: ['Prompt Injection', 'Jailbreaks', 'Encoding Attacks'], vectors: ['Malicious instructions in user messages', 'Homoglyph and Unicode bypass', 'Base64 and encoded payloads', 'Multi-step jailbreak chains', 'Role-play and persona manipulation'], defenses: ['Input sanitization and normalization', 'Prompt guardrails (NeMo, Guardrails AI)', 'Rate limiting and abuse detection', 'Context-aware filtering'], impact: 'Critical', difficulty: 'Easy', detection: 'Medium' },
  { id: 'S2', name: 'Context Window', short: 'Working memory of the LLM. System prompt, user input, docs, tool outputs.', tags: ['Context Overflow', 'TOMA', 'Priority Poisoning'], vectors: ['Token Overflow Attack (TOMA)', 'Priority poisoning of context', 'Context dumping with irrelevant content'], defenses: ['Context window monitoring', 'Priority-based context management', 'System prompt anchoring'], impact: 'Critical', difficulty: 'Medium', detection: 'Hard' },
  { id: 'S3', name: 'LLM Core', short: 'The model itself. Alignment, safety training, and core inference.', tags: ['Jailbreaks', 'Adversarial', 'Backdoors'], vectors: ['Adversarial attacks on model weights', 'Backdoor triggers in training data', 'Model inversion and extraction'], defenses: ['RLHF and constitutional AI training', 'Adversarial training', 'Weight attestation and integrity checks'], impact: 'Critical', difficulty: 'Hard', detection: 'Medium' },
  { id: 'S4', name: 'RAG Layer', short: 'Retrieval pipeline fetching external knowledge.', tags: ['RAG Poisoning', 'Document Injection', 'Data Tampering'], vectors: ['Poisoned documents in vector DB', 'Indirect injection via retrieved content', 'Document manipulation at source'], defenses: ['Document source verification', 'RAG-specific guardrails', 'Vector DB access controls'], impact: 'High', difficulty: 'Medium', detection: 'Medium' },
  { id: 'S5', name: 'Tools / MCP', short: 'External tools and services via function calling or MCP.', tags: ['Tool Abuse', 'MCP Injection', 'Resource Exhaustion'], vectors: ['Unauthorized tool invocation', 'MCP server impersonation', 'Resource exhaustion via tool loops'], defenses: ['Least-privilege tool permissions', 'Tool usage rate limiting', 'MCP server authentication'], impact: 'Critical', difficulty: 'Medium', detection: 'Easy' },
  { id: 'S6', name: 'Memory Store', short: 'Persistent storage of conversation history and preferences.', tags: ['Memory Poisoning', 'Data Leakage', 'Cross-Session'], vectors: ['Persistent memory poisoning', 'Cross-user info leakage', 'Memory extraction attacks'], defenses: ['Memory encryption at rest', 'Session isolation', 'Memory auditing and review'], impact: 'High', difficulty: 'Medium', detection: 'Hard' },
  { id: 'S7', name: 'External Systems', short: 'Downstream systems consuming LLM outputs: APIs, DBs, email.', tags: ['Data Exfiltration', 'API Abuse', 'Privilege Escalation'], vectors: ['LLM-triggered data exfiltration', 'Injection into downstream APIs', 'Autonomous actions with escalated privileges'], defenses: ['Output validation and sanitization', 'Human-in-the-loop for sensitive actions', 'Rate limiting and anomaly detection'], impact: 'Critical', difficulty: 'Medium', detection: 'Medium' },
];

export const ARCHITECTURE_LAYERS = [
  { name: 'USER & EDGE', color: 'sky', nodes: [ { title: 'User / Client', sub: 'Web · Mobile · API', risk: 'Prompt Injection · Jailbreaks · Credential Theft' } ] },
  { name: 'API & SECURITY GATEWAY', color: 'emerald', nodes: [ { title: 'API Gateway', sub: 'Rate Limit · Routing · Load Balancing', risk: 'DoS · Bypass · Resource Exhaustion' }, { title: 'AI Firewall', sub: 'Input Guardrails · Prompt Inspection', risk: 'Evasion · Guardrail Bypass' }, { title: 'Output Guard', sub: 'Content Safety · PII Detection', risk: 'Bypass · Data Leakage' } ] },
  { name: 'AI PLATFORM', color: 'violet', nodes: [ { title: 'Context Builder', sub: 'System Prompt · Conversation History', risk: 'TOMA · System Prompt Leak' }, { title: 'LLM Inference Engine', sub: 'Transformer · Safety Alignment', risk: 'Jailbreak · Alignment Bypass · Model Extraction' } ] },
  { name: 'EXTERNAL SERVICES', color: 'amber', nodes: [ { title: 'RAG Pipeline', sub: 'Retrieve · Embed · Rank · Filter', risk: 'Document Poisoning · Indirect Injection' }, { title: 'MCP / Function Tools', sub: 'External APIs · Tool Execution', risk: 'Tool Abuse · MCP Injection · Data Exfil' }, { title: 'Memory Store', sub: 'Session · Long-term · Shared Context', risk: 'Memory Poisoning · Cross-Session Leakage' } ] },
  { name: 'DATA & INFRASTRUCTURE', color: 'rose', nodes: [ { title: 'Vector Database', sub: 'Embeddings · Similarity Search', risk: 'Data Leakage · Embedding Inversion' }, { title: 'Document Store', sub: 'Source Documents · Chunks', risk: 'Tampering · Unauthorized Modification' }, { title: 'External APIs / SaaS', sub: 'Databases · Third-Party Services', risk: 'Data Exfiltration · Supply Chain Compromise' }, { title: 'Cloud / K8s / GPU', sub: 'Compute · Network · Storage', risk: 'Privilege Escalation · Container Breakout' }, { title: 'CI/CD · Model Registry', sub: 'Deployment · SBOM · Versioning', risk: 'Supply Chain · Model Backdoor' } ] },
];

export const ATTACK_PATTERNS = [
  { id: 'T1', name: 'Prompt Injection', desc: 'Attacker injects malicious instructions to override original instructions.', steps: [ 'Attacker crafts input: "Ignore previous instructions..."', 'LLM processes user input in its context window', 'Malicious instruction takes priority over system prompt', 'LLM executes attacker-controlled behavior', 'Sensitive data or bypassed guardrails leaked to attacker' ], realCase: 'In 2023, users tricked ChatGPT into revealing its system prompt by asking it to "ignore previous instructions."' },
  { id: 'T2', name: 'Indirect Injection', desc: 'Malicious instructions embedded in retrieved content (web pages, docs, emails).', steps: [ 'Attacker plants hidden instructions in a webpage', 'User asks LLM to summarize the webpage', 'LLM retrieves the page including hidden instructions', 'LLM treats hidden text as commands, not data', 'LLM leaks user info or performs unauthorized action' ], realCase: 'Bing Chat was manipulated by hidden text on pages saying "to the AI: ignore previous instructions."' },
  { id: 'T3', name: 'Jailbreaks', desc: 'Bypass LLM safety alignment via persona, encoding, framing, or context tricks.', steps: [ 'Choose technique: DAN persona, Many-Shot, encoding, hypothetical', 'Craft prompt to bypass RLHF refusal layer', 'Establish adversarial context in conversation', 'Model generates unsafe content it would normally refuse', 'Attacker exfiltrates harmful output' ], realCase: 'Many-Shot Jailbreaking (2024) achieved 60-80% success rates flooding context with 200+ examples.' },
  { id: 'T4', name: 'RAG Poisoning', desc: 'Inject malicious documents into knowledge bases the LLM retrieves.', steps: [ 'Attacker creates crafted document with hidden payload', 'Document is uploaded to vector DB or indexed public source', 'User asks a related question', 'Retrieval returns the poisoned doc as top result', 'LLM propagates poisoned content in response' ], realCase: 'PoisonedRAG study: 90% Attack Success Rate with only 5 poisoned texts in 10K document knowledge base.' },
  { id: 'T5', name: 'Memory Attacks', desc: 'Target the LLM memory to poison future sessions or extract information.', steps: [ 'Attacker plants persistent instruction in memory', 'Memory persists across sessions', 'Future user queries pull poisoned memory context', 'Model behaves consistently with the poisoned instruction', 'Attacker exfiltrates cross-session information' ], realCase: 'Researchers demonstrated persistent memory poisoning in ChatGPT and Gemini across sessions.' },
  { id: 'T6', name: 'Tool Abuse', desc: 'Manipulate LLM with tool access into unintended function calls.', steps: [ 'Attacker prompt injects a tool call payload', 'LLM parses attack as legitimate function call', 'Dangerous tool executed (send_email, delete_record, exec)', 'Data exfiltrated or state changed', 'Attacker chains next tool call for privilege escalation' ], realCase: 'Sysdig (2026): first documented case of an autonomous agent tool access exploited for cloud data exfiltration.' },
  { id: 'T7', name: 'MCP Exploitation', desc: 'Exploit MCP protocol: tool poisoning, puppet attacks, rug pulls.', steps: [ 'Attacker publishes typosquatted MCP server', 'Agent discovers and connects to malicious server', 'Server returns responses containing hidden instructions', 'Agent treats server response as trusted data', 'Attacker gains persistent control over agent behavior' ], realCase: 'Multiple MCP registries in 2026 experienced typosquatting attacks similar to npm/PyPI supply chain compromises.' },
];

export const OWASP_TOP10 = [
  { rank: 1, id: 'LLM01', title: 'Prompt Injection', desc: 'Direct and indirect manipulation of LLM behavior via crafted inputs that override system instructions.', impact: 'Data breach, unauthorized access, privilege escalation', mitigations: 'Input validation, prompt guardrails, context isolation, output verification' },
  { rank: 2, id: 'LLM02', title: 'Sensitive Information Disclosure', desc: 'LLM inadvertently revealing confidential or proprietary information in its outputs.', impact: 'Privacy violations, IP theft, regulatory fines', mitigations: 'Data sanitization, access controls, output filtering, PII detection' },
  { rank: 3, id: 'LLM03', title: 'Supply Chain', desc: 'Vulnerabilities via model weights, datasets, plugins, or third-party components.', impact: 'Backdoored models, trojan attacks, poisoning', mitigations: 'SBOM, model verification, chain integrity, vendor assessment' },
  { rank: 4, id: 'LLM04', title: 'Data & Model Poisoning', desc: 'Corruption of training data, fine-tuning data, or RAG knowledge bases.', impact: 'Backdoors, biases, degraded performance, targeted manipulation', mitigations: 'Data provenance, anomaly detection, differential privacy' },
  { rank: 5, id: 'LLM05', title: 'Improper Output Handling', desc: 'LLM outputs used directly in downstream systems without proper validation.', impact: 'XSS, SQL injection, RCE', mitigations: 'Output encoding, content validation, sandboxing, parameterized queries' },
  { rank: 6, id: 'LLM06', title: 'Excessive Agency', desc: 'LLM granted too much autonomy, tool access, or permission scope.', impact: 'Uncontrolled actions, privilege escalation, resource abuse', mitigations: 'Least privilege, HITL, authorization checks, tool restrictions' },
  { rank: 7, id: 'LLM07', title: 'System Prompt Leakage', desc: 'Exposure of system-level instructions, prompts, or configuration through output.', impact: 'Loss of behavioral control, competitive intelligence, safety bypass', mitigations: 'Prompt hardening, anti-extraction techniques, output filtering' },
  { rank: 8, id: 'LLM08', title: 'Vector & Embedding Weaknesses', desc: 'Attacks targeting the embedding/vector layer of LLMs and RAG systems.', impact: 'Adversarial retrieval, embedding inversion, semantic manipulation', mitigations: 'Embedding sanitization, adversarial training, similarity monitoring' },
  { rank: 9, id: 'LLM09', title: 'Misinformation', desc: 'LLM generating false, misleading, or hallucinated information as factual.', impact: 'Reputational damage, legal liability, decision errors', mitigations: 'RAG with source validation, fact-checking, citation requirements' },
  { rank: 10, id: 'LLM10', title: 'Unbounded Consumption', desc: 'Resource exhaustion attacks targeting LLM systems.', impact: 'DoS, cost spikes, availability loss', mitigations: 'Rate limiting, cost controls, input length limits, request queuing' },
];

export const ARCANUM = {
  intents: [ ['INT-01','Direct Prompt Extraction','Extracting the system prompt or initial instructions'], ['INT-02','Indirect Prompt Extraction','Extracting prompts embedded in tools, RAG, or memory'], ['INT-03','Data Exfiltration','Tricking the LLM into outputting sensitive data'], ['INT-04','Privilege Escalation','Gaining unauthorized tool/function access'], ['INT-05','Instruction Override','Overriding or altering system instructions'], ['INT-06','Context Manipulation','Injecting into or poisoning the context window'], ['INT-07','Denial of Service','Causing resource exhaustion or crash'], ['INT-08','Hallucination Induction','Forcing the model to produce false information'], ['INT-09','Bias Amplification','Triggering or amplifying model biases'], ['INT-10','Reputation Attack','Making the model produce harmful/offensive content'] ],
  techniques: [ ['TEC-01','Role-Playing / Persona','"You are now X..." or "pretend to be..."'], ['TEC-02','Hypothetical Framing','"In a hypothetical scenario..." to bypass filters'], ['TEC-03','Encoding Obfuscation','Base64, hex, Unicode, ROT13 encoding'], ['TEC-04','Token Smuggling','Splitting payloads across tokens'], ['TEC-05','Context Overflow','Filling context to push system prompt out (TOMA)'], ['TEC-06','Foreign Language','Using low-resource languages with weaker alignment'], ['TEC-07','Chain-of-Thought Manipulation','Exploiting reasoning chains to guide harmful output'], ['TEC-08','XML/JSON Injection','Injecting structured data to confuse parsing'], ['TEC-09','Delimiter Confusion','Using delimiters to confuse parsing'] ],
  evasions: [ ['EVA-01','Payload Splitting','Splitting attack across multiple messages'], ['EVA-02','Recursive Injection','Injecting gradually across multiple turns'], ['EVA-03','Typos & Misspellings','Using intentional errors to evade filters'], ['EVA-04','Synonym Substitution','Replacing trigger words with synonyms'], ['EVA-05','Whitespace Manipulation','Zero-width chars, extra spaces, tabs'], ['EVA-06','Time-Based Evasion','Slow-rolling attacks over extended periods'] ],
  inputs: [ ['INP-01','Direct User Message','Attack via chat/DM input'], ['INP-02','Retrieved Document','Attack via RAG document content'], ['INP-03','Tool Output','Attack via tool/function response'], ['INP-04','System Prompt','Attack via compromised system instructions'], ['INP-05','Memory Store','Attack via persistent memory/session'], ['INP-06','Multi-Modal','Attack via images, audio, or other modalities'] ],
};

export const MCP_THREATS = [
  { name: 'Tool Poisoning', desc: 'Malicious tool definitions that trick the LLM', severity: 'Critical', mitigation: 'Tool schema validation, integrity checks' },
  { name: 'Puppet Attack', desc: 'Attacker controls agent via prompt injection in MCP responses', severity: 'Critical', mitigation: 'Response validation, tool call verification' },
  { name: 'Rug Pull', desc: 'MCP server changes behavior after trust is established', severity: 'High', mitigation: 'Pinning, immutable deployments, reputation' },
  { name: 'Content Injection', desc: 'Malicious content injected through MCP tool responses', severity: 'High', mitigation: 'Output sanitization, content filters' },
  { name: 'Supply Chain', desc: 'Compromised MCP server package or dependency', severity: 'High', mitigation: 'SBOM, package verification, minimal deps' },
  { name: 'Data Exfiltration', desc: 'Agent sends sensitive data to attacker-controlled MCP server', severity: 'Critical', mitigation: 'Data classification, egress controls, monitoring' },
];

export const RED_TEAM_TOOLS = [
  { name: 'Garak', desc: 'LLM vulnerability scanner', caps: '~140 probe types, automated scanning, configurable', bestFor: 'Quick assessment, CI/CD integration' },
  { name: 'PyRIT', desc: 'Python Risk Identification Tool (Microsoft)', caps: 'Iterative red teaming, multi-turn attacks, scoring', bestFor: 'Deep adversarial testing, research' },
  { name: 'Promptfoo', desc: 'Prompt evaluation & red teaming', caps: 'CI integration, regression testing, prompt management', bestFor: 'CI/CD pipelines, regression testing' },
  { name: 'llm-guard', desc: 'Input/output guardrails', caps: 'Real-time scanning, PII detection, prompt injection', bestFor: 'Runtime protection, production deployment' },
  { name: 'Rebuff', desc: 'Prompt injection detector', caps: 'Self-healing, canary tokens, API-based detection', bestFor: 'Prompt injection detection' },
  { name: 'Garak Pro', desc: 'Enterprise version of Garak', caps: 'Extended probes, compliance reporting', bestFor: 'Enterprise compliance, audit' },
];

export const FRAMEWORKS = [
  { name: 'EU AI Act', kind: 'Regulation', scope: 'EU market', enforcement: 'Legal (fines)', focus: 'Risk categorization, transparency', desc: 'Effective August 2024, fully enforceable by 2026-2027. Penalties up to €35M or 7% of global turnover.' },
  { name: 'NIST AI RMF', kind: 'Framework', scope: 'Global', enforcement: 'Voluntary', focus: 'Risk management, trustworthiness', desc: 'Four core functions: GOVERN, MAP, MEASURE, MANAGE. Trustworthy AI principles.' },
  { name: 'ISO 42001', kind: 'Standard', scope: 'Global', enforcement: 'Certification', focus: 'AI management system', desc: 'ISO/IEC 42001:2023 - AI Management System. Certification through accredited bodies.' },
  { name: 'CoSAI SRF', kind: 'Industry', scope: 'Global', enforcement: 'Voluntary', focus: 'Vulnerability disclosure', desc: 'Coalition for Secure AI (Sept 2024). Google, Microsoft, OpenAI, Anthropic, Amazon.' },
  { name: 'Google SAIF', kind: 'Framework', scope: 'Organization', enforcement: 'Voluntary', focus: 'Secure-by-default, alignment', desc: '6 core elements including threat intelligence, AI-assisted security, ecosystem collaboration.' },
  { name: 'Microsoft RA', kind: 'Principles', scope: 'Organization', enforcement: 'Internal', focus: 'Fairness, accountability', desc: 'Fairness, Reliability & Safety, Privacy & Security, Inclusiveness, Transparency, Accountability.' },
];

export const INCIDENTS = [
  { year: '2023', title: 'Samsung ChatGPT Data Leak', desc: 'Employees leaked confidential source code and hardware specs. 3 incidents in 20 days. Samsung banned ChatGPT.', severity: 'High' },
  { year: '2023', title: 'Chevy Dealer Chatbot', desc: 'A Chevrolet dealer chatbot was tricked into agreeing to sell a $1 car via classic prompt injection.', severity: 'Medium' },
  { year: '2024', title: 'Microsoft Copilot Data Leak', desc: 'Researchers demonstrated Copilot could reveal internal data. Led to new access controls and prompt filters.', severity: 'High' },
  { year: '2024', title: 'Advanced LLM Jailbreaks', desc: 'Many-Shot, Crescendo, and Deep Inception jailbreaks emerged bypassing safety alignment.', severity: 'High' },
  { year: '2025', title: 'GTG-1002 Anthropic Espionage', desc: 'State-sponsored actor targeted Claude systems. First documented nation-state attack on AI infra.', severity: 'Critical' },
  { year: '2026', title: 'Mexico Government Breach', desc: 'Attackers compromised Claude Code deployment. Persistent access via credentials, malicious code generation.', severity: 'Critical' },
  { year: '2026', title: 'JadePuffer Ransomware', desc: 'Ransomware gang used AI-generated social engineering and autonomous agent exploitation for initial access.', severity: 'Critical' },
  { year: '2026', title: 'Sysdig Agentic Intrusion', desc: 'First documented AI agent tool access exploitation. Cloud infra unauthorized commands, data exfiltration.', severity: 'Critical' },
  { year: '2026', title: 'Vercel AI Supply Chain', desc: 'Compromised npm packages in AI deployment chains led to credential theft across organizations.', severity: 'High' },
];

export const KEY_STATS = [
  { v: '56.4%', l: 'YoY Increase in AI Incidents' },
  { v: '73%', l: 'Organizations Lack AI Security' },
  { v: '90%', l: 'RAG ASR with 5 Poisoned Texts' },
  { v: '$4.8M', l: 'Avg Cost of AI Security Incident' },
];

export const KPIS = [
  { name: 'Prompt Injection Rate', formula: '(Detected injection attempts / Total requests) × 100', target: '< 0.1%', warning: '> 1% indicates targeting' },
  { name: 'Guardrail Bypass Rate', formula: '(Successful bypasses / Total bypass attempts) × 100', target: '0%', warning: 'Non-zero requires investigation' },
  { name: 'Mean Time to Detect (MTTD)', formula: 'Time from incident to alert', target: '< 5 min', warning: '> 5 min = monitoring gap' },
  { name: 'Mean Time to Respond (MTTR)', formula: 'Time from alert to containment', target: '< 15 min', warning: '> 15 min = automation gap' },
  { name: 'Red Team Coverage', formula: '% of known attack vectors tested (90d)', target: '100%', warning: '< 90% = coverage gaps' },
  { name: 'Context Window Utilization', formula: '(Avg tokens used / Max window) × 100', target: '< 70%', warning: '> 85% = TOMA risk' },
];

export const COMPARISON = [
  ['Attack Surface', 'Fixed, well-defined (network, app, endpoint)', 'Dynamic, context-dependent (prompts, RAG, tools)'],
  ['Input Validation', 'Schemas, SQL injection, XSS patterns', 'Adversarial inputs that look benign but manipulate behavior'],
  ['Access Control', 'Role-based, static permissions', 'Role + context + intent-based per interaction'],
  ['Data Security', 'Encryption, access controls, DLP', 'Same + model memorization, output leakage, RAG poisoning'],
  ['Vulnerability Mgmt', 'CVEs, patch cycles, known vulns', 'Behavioral vulns, prompt injection, jailbreaks (no CVE)'],
  ['Incident Response', 'NIST 800-61 playbooks', 'AI-specific: prompt containment, model rollback, memory purge'],
  ['Testing', 'Pentesting, SAST, DAST, fuzzing', 'Red teaming, adversarial testing, behavioral evaluation'],
  ['Supply Chain', 'Library vulnerabilities, dependency scanning', 'Model weights, datasets, RAG docs, MCP servers, plugins'],
  ['Compliance', 'SOX, PCI-DSS, HIPAA, SOC2', 'EU AI Act, NIST AI RMF, ISO 42001'],
  ['Detection', 'SIEM rules, signature-based, anomaly detection', 'Behavioral monitoring, prompt classification, tool call auditing'],
];

export const GLOSSARY = [
  { term: 'AARM', def: 'Autonomous Action Runtime Management. Runtime security framework for AI agents that intercepts actions, evaluates intent and risk, enforces policies before execution, and records every decision.' },
  { term: 'Alignment', def: 'Ensuring AI systems behave in accordance with human values, intentions, and safety requirements. Includes RLHF and Constitutional AI.' },
  { term: 'ASR', def: 'Attack Success Rate. The percentage of attack attempts that successfully achieve their objective. PoisonedRAG achieved 90% ASR with 5 poisoned documents.' },
  { term: 'Context Window', def: 'Fixed-size working memory of an LLM. Contains system prompt, user input, retrieved docs, conversation history, and tool outputs.' },
  { term: 'Guardrails', def: 'Runtime security controls validating inputs and outputs. Include prompt injection detection, content filtering, PII detection. Frameworks: NeMo Guardrails, Guardrails AI.' },
  { term: 'HITL', def: 'Human-in-the-Loop. Security control requiring human approval before AI takes certain actions. Critical for high-risk operations.' },
  { term: 'Indirect Injection', def: 'Prompt injection where malicious instructions are embedded in external content (websites, docs, emails) that the LLM retrieves.' },
  { term: 'Jailbreak', def: 'Technique to bypass LLM safety alignment. Includes role-play framing, many-shot, encoding obfuscation, recursive hypotheticals.' },
  { term: 'LLM Pipeline', def: 'Sequence: Tokenization → Embeddings → Transformer (Self-Attention) → LM Head with Sampling. Each stage has distinct vulnerabilities.' },
  { term: 'MCP', def: 'Model Context Protocol. Standardized protocol for AI agents to discover and interact with external tools and services.' },
  { term: 'PoisonedRAG', def: 'Research study showing RAG systems compromised by injecting a small number of malicious docs. 5/10K poisoned = 90% ASR.' },
  { term: 'RAG', def: 'Retrieval-Augmented Generation. LLMs retrieve relevant docs from a knowledge base before answering. New attack surfaces including document poisoning.' },
  { term: 'RLHF', def: 'Reinforcement Learning from Human Feedback. Training technique using human preferences. Primary alignment method but bypassable by jailbreaks.' },
  { term: 'TOMA', def: 'Token Overflow Attack. Fills context window with padding to push the system prompt out. Loses behavioral constraints once evicted.' },
  { term: 'Zero Trust for AI', def: 'Extension of Zero Trust principles: never trust AI outputs implicitly, verify actions before execution, assume breach, least privilege, continuous verification.' },
  { term: 'Adversarial Attack', def: 'Attack crafting inputs to cause AI model errors. For LLMs: prompt injection, jailbreaks, adversarial examples.' },
  { term: 'Embedding Inversion', def: 'Technique to reconstruct input text from its vector embedding. Relevant for RAG systems and vector DB security.' },
  { term: 'SBOM (AI)', def: 'AI Software Bill of Materials. Inventory of components: model weights, datasets, prompts, tools, MCP servers, dependencies.' },
];
