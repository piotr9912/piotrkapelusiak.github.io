const projects = [
  {
    name: "Meridian",
    label: "Invoice investigation",
    category: "Financial operations",
    stack: ["Python", "LangGraph", "SQLite"],
    problem:
      "An invoice is partially paid while its department is over budget.",
    method:
      "Connect five modules to trace a PDF, payments, budget rows, procedure and approval in one process.",
    evidence:
      "Separate the PLN 1,840 shortfall from the PLN 10,000 budget variance. Review the note before approving it.",
    repo: "enterprise-ai-operating-system",
    url: "https://github.com/piotr9912/enterprise-ai-operating-system",
  },
  {
    name: "Atlas",
    label: "Enterprise RAG platform",
    repo: "enterprise-rag-platform",
    category: "AI & search",
    stack: ["Qdrant", "ONNX", "FastAPI"],
    problem:
      "How can a Polish-speaking analyst verify an answer in an English procedure?",
    method:
      "Atlas combines multilingual vector retrieval and keyword search, reranks candidates and displays the exact source lines and revision. Optional generated drafts must cite retrieved text.",
    evidence:
      "On 15 answerable tuning queries, the correct top result rose from 13 to 15. On seven additional answerable queries, both methods scored 7/7. These small, hand-written sets measure retrieval only.",
    url: "https://github.com/piotr9912/enterprise-rag-platform",
  },
  {
    name: "Pulse",
    label: "Transaction anomaly detection",
    repo: "transaction-anomaly-detection",
    category: "Machine learning",
    stack: ["scikit-learn", "SHAP", "Python"],
    problem:
      "Which transactions should a team review if it has capacity for roughly 5% of payments?",
    method:
      "The experiment compares Random Forest and Isolation Forest on chronological splits, with a threshold selected on validation data. Each alert can be inspected in a dashboard.",
    evidence:
      "On 1,200 synthetic test transactions, Random Forest flagged 42 cases and caught 34 of 56 labelled anomalies. Review the 22 misses as well as the eight false alarms.",
    url: "https://github.com/piotr9912/transaction-anomaly-detection",
  },
  {
    name: "Relay",
    label: "Browser automation agent",
    repo: "ai-browser-automation-agent",
    category: "Agents",
    stack: ["Playwright", "LangGraph", "SQLite"],
    problem:
      "One system exports CSV. Another only shows a paginated table. Which trades disagree?",
    method:
      "Playwright collects records from two simulated portals. A deterministic comparison checks currency, amount and status. An Excel assignment needs human approval before saving.",
    evidence:
      "The demo finds four discrepancies. Trade FX-104 is marked FAILED in both systems, so it belongs in the open queue but does not count as a discrepancy.",
    url: "https://github.com/piotr9912/ai-browser-automation-agent",
  },
  {
    name: "Gauge",
    label: "Model release decisions",
    category: "Machine learning",
    stack: ["Python", "Pydantic", "FastAPI"],
    problem: "A faster model invents an FX deadline.",
    method:
      "Score paired answers against passages and apply a critical failure veto.",
    evidence:
      "Inspect FX-101, correct it and tighten the latency limit. The twelve cases use simulated responses.",
    repo: "ai-model-evaluation-platform",
    url: "https://github.com/piotr9912/ai-model-evaluation-platform",
  },
  {
    name: "Flux",
    label: "Real-time transfer review",
    category: "Data systems",
    stack: ["Kafka", "PostgreSQL", "Redis"],
    problem: "A retried message can inflate transfer totals.",
    method:
      "Deduplicate by ID in SQL and push alerts to the operator over WebSockets. The default local mode uses SQLite.",
    evidence:
      "Pause the stream, replay the last ID and verify that only the duplicate count increases.",
    repo: "real-time-financial-intelligence",
    url: "https://github.com/piotr9912/real-time-financial-intelligence",
  },
  {
    name: "Conductor",
    label: "Payment review workflow",
    category: "Agents",
    stack: ["LangGraph", "SQLite"],
    problem:
      "Parallel checks and competing reviewers can produce stale decisions.",
    method:
      "Route the results into a handover and check the stored revision before accepting a verdict.",
    evidence: "Try submitting two decisions against the same revision.",
    repo: "ai-agent-orchestration-platform",
    url: "https://github.com/piotr9912/ai-agent-orchestration-platform",
  },
  {
    name: "Nexus",
    label: "Payment relationships",
    category: "Data systems",
    stack: ["NetworkX", "Neo4j", "Cypher"],
    problem: "Two suppliers share a receiving account.",
    method:
      "Traverse links between invoices, payments and accounts with source records.",
    evidence:
      "Inspect ACC-77 and distinguish a relationship from evidence of misconduct.",
    repo: "enterprise-ai-knowledge-graph",
    url: "https://github.com/piotr9912/enterprise-ai-knowledge-graph",
  },
  {
    name: "Prism Invoices",
    label: "Invoice review",
    category: "Financial operations",
    stack: ["Tesseract", "Python", "Excel"],
    problem: "A scanned invoice can hide an inconsistent total.",
    method:
      "Review field evidence and compare the amounts before exporting the register.",
    evidence: "Find the PLN 100 discrepancy and inspect the approval state.",
    repo: "ai-document-intelligence",
    url: "https://github.com/piotr9912/ai-document-intelligence",
  },
  {
    name: "Margin",
    label: "Budget variance analysis",
    category: "Financial operations",
    stack: ["Python", "Excel", "Qwen"],
    problem: "Budget owners need to explain a variance.",
    method:
      "Use Python for calculations and an optional model for intent classification.",
    evidence: "Trace the sample variance to the original workbook rows.",
    repo: "ai-financial-copilot",
    url: "https://github.com/piotr9912/ai-financial-copilot",
  },
  {
    name: "Folio Local",
    label: "Private procedure search",
    category: "AI & search",
    stack: ["Ollama", "SQLite", "Python"],
    problem: "A team wants to search Polish procedures locally.",
    method:
      "Retrieve passages and optionally produce a cited answer with a local model.",
    evidence:
      "Compare the evidence with the generated answer and inspect an unrelated question.",
    repo: "local-private-ai-assistant",
    url: "https://github.com/piotr9912/local-private-ai-assistant",
  },
  {
    name: "Foundry",
    label: "Trade ingestion pipeline",
    category: "Data systems",
    stack: ["Spark", "SQL", "PostgreSQL"],
    problem: "Repeated trade files and invalid currencies distort totals.",
    method:
      "Validate rows, quarantine bad data and apply a batch quality threshold.",
    evidence:
      "Replay the same file and compare accepted IDs with quarantined rows.",
    repo: "enterprise-data-pipeline",
    url: "https://github.com/piotr9912/enterprise-data-pipeline",
  },
  {
    name: "Watchline",
    label: "Audit log investigation",
    category: "Data systems",
    stack: ["Python", "JSON"],
    problem: "An unusual export needs context.",
    method:
      "Link synthetic identity events to export volumes and collect supporting records.",
    evidence:
      "Compare a flag with its underlying events before preparing a review note.",
    repo: "ai-cybersecurity-assistant",
    url: "https://github.com/piotr9912/ai-cybersecurity-assistant",
  },
  {
    name: "Prism Vision",
    label: "Printed digit recognition",
    category: "Machine learning",
    stack: ["OpenCV", "PyTorch", "NumPy"],
    problem: "A missed digit can look like an accounting error.",
    method:
      "Align a synthetic PR-16 form, read 32 digits and compare line amounts to the total.",
    evidence:
      "Inspect the digit crops before accepting a discrepancy. The layout is fixed.",
    repo: "computer-vision-document-analysis",
    url: "https://github.com/piotr9912/computer-vision-document-analysis",
  },
  {
    name: "Airlift",
    label: "Classifier rollout sandbox",
    category: "Machine learning",
    stack: ["Docker", "Prometheus", "Terraform"],
    problem: "A new ticket classifier may misroute cases.",
    method: "Split traffic in a sandbox and track quality before promotion.",
    evidence:
      "Trigger rollback and inspect the errors. This is a simulated rollout.",
    repo: "cloud-ai-deployment-platform",
    url: "https://github.com/piotr9912/cloud-ai-deployment-platform",
  },
  {
    name: "Recall",
    label: "Memory across sessions",
    category: "Agents",
    stack: ["LangGraph", "SQLite", "MCP"],
    problem: "Guidance changes after a shift ends.",
    method: "Keep scoped revisions and require review of proposed updates.",
    evidence:
      "Compare the approved instruction with a pending revision across sessions.",
    repo: "enterprise-ai-memory-agent",
    url: "https://github.com/piotr9912/enterprise-ai-memory-agent",
  },
  {
    name: "Echo",
    label: "Voice desktop agent",
    repo: "ai-voice-desktop-agent",
    category: "Agents",
    stack: ["Whisper", "MCP", "Python"],
    problem:
      "Can an analyst ask for a settlement report by voice and still check exactly what will run?",
    method:
      "Local Polish transcription feeds a limited command grammar. A preview binds the action to the selected file. The user can correct, approve or cancel before execution.",
    evidence:
      "Choose a report, then change the source file after planning. Echo rejects the outdated snapshot. The demo uses a dedicated folder and synthetic documents.",
    url: "https://github.com/piotr9912/ai-voice-desktop-agent",
  },
  {
    name: "Beacon",
    label: "Corporate actions control tower",
    repo: "corporate-actions-control-tower",
    category: "Financial operations",
    stack: ["LangGraph", "MCP", "PostgreSQL"],
    problem:
      "What happens if a custodian changes a deadline after an election has been approved?",
    method:
      "Four workflow steps check eligibility, deadlines, control references and follow-up actions. A reviewer records the decision. New revisions reopen the case and preserve the previous review.",
    evidence:
      "Approve CA-4101, then import the second revision. The earlier cutoff and outdated election block approval. A third revision restores eligibility and requires a fresh decision.",
    url: "https://github.com/piotr9912/corporate-actions-control-tower",
  },
  {
    name: "Switchboard",
    label: "AI model router",
    repo: "ai-model-router",
    category: "AI & search",
    stack: ["Python", "Ollama", "REST"],
    problem:
      "Which model profiles meet the budget and response time constraints of a given request?",
    method:
      "A routing policy evaluates candidate profiles and shows why each one qualifies or drops out. A simulation mode uses illustrative prices, latencies and responses.",
    evidence:
      "Change the budget and deadline for a handover request. Inspect excluded models and the fallback decision. The simulated numbers are assumptions.",
    url: "https://github.com/piotr9912/ai-model-router",
  },
  {
    name: "Operations Agents",
    label: "Multi-agent financial operations",
    repo: "multi-agent-financial-operations",
    category: "Agents",
    stack: ["LangGraph", "Redis", "MCP"],
    problem:
      "A reviewer needs to see which records explain a cash difference before approving a report.",
    method:
      "A supervisor routes work through reconciliation, risk, investigation and reporting. MCP provides investigation checks. SQL stores the report and review history.",
    evidence:
      "In the sample, a EUR 500 gap and a EUR −2,250 outstanding item explain a EUR −1,750 control difference. USD stays separate.",
    url: "https://github.com/piotr9912/multi-agent-financial-operations",
  },
  {
    name: "Folio Extract",
    label: "Financial document intelligence",
    repo: "financial-document-intelligence",
    category: "AI & search",
    stack: ["OCR", "SQLite", "Python"],
    problem:
      "An analyst has a figure from a scanned confirmation. Which page actually supports it?",
    method:
      "Folio indexes pages from financial PDFs, runs OCR on scans and presents candidates next to the original page image so a reviewer can check the extraction.",
    evidence:
      "Compare a scanned confirmation to a text invoice. Inspect the page evidence before exporting a result, then try importing the same document again.",
    url: "https://github.com/piotr9912/financial-document-intelligence",
  },
  {
    name: "Shift Handover",
    label: "Middle office case transfers",
    repo: "middle-office-handover",
    category: "Financial operations",
    stack: ["React", "FastAPI", "PostgreSQL"],
    problem: "How does an outgoing shift know who accepted an open case?",
    method:
      "A handover queue records ownership, the next action and acceptance across three regions. Version checks protect changes from concurrent edits.",
    evidence:
      "Open a case in two tabs and save a change in one. The second tab must refresh before it can overwrite a newer decision.",
    url: "https://github.com/piotr9912/middle-office-handover",
  },
  {
    name: "Ledgerline",
    label: "Cash reconciliation agent",
    repo: "cash-reconciliation-agent",
    category: "Financial operations",
    stack: ["Python", "FastAPI", "CSV"],
    problem:
      "How can a reviewer trace a cash difference back to the original bank and ledger rows?",
    method:
      "Ledgerline compares records, displays currency-level totals and links exceptions to input lines. Optional AI drafts a handover after the reconciliation is complete.",
    evidence:
      "The sample pairs 12 bank rows with 11 ledger rows, yielding seven matched cases and five cases for review.",
    url: "https://github.com/piotr9912/cash-reconciliation-agent",
  },
  {
    name: "Procedures Assistant",
    label: "Financial procedure search",
    repo: "financial-procedures-assistant",
    category: "AI & search",
    stack: ["BM25", "Python", "OpenAI"],
    problem:
      "How can a team find evidence for a procedure question before deciding whether to use a language model?",
    method:
      "A lexical search returns passages with line ranges and hashes. The optional draft flow checks quoted text against the retrieved passages.",
    evidence:
      "Ask about missing settlement instructions. Compare the returned lines with the underlying document and check how the system handles a question beyond the collection.",
    url: "https://github.com/piotr9912/financial-procedures-assistant",
  },
  {
    name: "Settlement Tracker",
    label: "Settlement exception queue",
    repo: "settlement-exception-tracker",
    category: "Financial operations",
    stack: ["SQLite", "Python", "CSV"],
    problem:
      "A team needs to decide which unsettled trades to investigate first and who owns them.",
    method:
      "The tracker validates imported rows, calculates urgency, and records changes to ownership. Analysts can filter the queue and export the results.",
    evidence:
      "Move the reporting date and inspect which cases change priority. Compare notional amounts within each currency separately.",
    url: "https://github.com/piotr9912/settlement-exception-tracker",
  },
];
