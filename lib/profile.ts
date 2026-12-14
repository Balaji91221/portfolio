export const systems = [
  {
    title: "Voice AI for brokerage calls",
    summary: "I cut Gemini’s first-response latency from 3.77 to 1.45 seconds on a platform for inbound and outbound calls.",
    detail: "I built two LiveKit workers, one that combines speech recognition, an LLM and speech synthesis, and another for direct speech-to-speech calls. I added concurrency controls to keep calls within carrier limits after crashes and caching to avoid duplicate model requests.",
    stack: "Python · FastAPI · LiveKit · Redis · React",
  },
  {
    title: "Document-grounded support",
    summary: "I built a retrieval-augmented generation (RAG) assistant that answers from each company’s own documents.",
    detail: "I combined keyword and vector search in Qdrant, merged the rankings and reranked passages with an LLM. Agents split complex questions into smaller searches. A separate check compares the answer with the retrieved evidence.",
    stack: "Qdrant · LangChain · FastAPI · MySQL",
  },
  {
    title: "A gateway for 10+ providers",
    summary: "I gave applications one API for chat, embeddings and reranking across model providers.",
    detail: "I added provider health checks and automatic fallback to handle outages. Teams can track spend through a dashboard, set budgets and enforce rate limits. A WebSocket proxy supports live audio sessions.",
    stack: "LiteLLM · ClickHouse · FastAPI · TypeScript",
  },
  {
    title: "From API schemas to agent tools",
    summary: "I built a publishing workflow that turns GraphQL, OpenAPI and MySQL operations into Model Context Protocol (MCP) tools.",
    detail: "Teams can edit tool descriptions without redeploying. I connected role-based policies and approvals to a deployment pipeline with health checks and rollback.",
    stack: "MCP Python SDK · Docker · Kubernetes · Jenkins",
  },
]

export const expertise = [
  ["AI & retrieval", "LLM applications, hybrid search, reranking, answer verification, Qdrant"],
  ["Agents & automation", "MCP, A2A, LangGraph, tool calling, scheduled workflows"],
  ["Voice AI", "LiveKit, SIP, streaming audio, speech recognition and synthesis"],
  ["Backend & data", "Python, FastAPI, GraphQL, PostgreSQL, Redis, ClickHouse"],
  ["Deployment & reliability", "Docker, Kubernetes, Jenkins, Grafana, provider fallback"],
  ["Frontend", "TypeScript, React, Next.js, React Flow, Tailwind CSS"],
]
