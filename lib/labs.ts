import { systems } from "./profile"

export const labs = [
  {
    slug: "voice", name: "Voice AI", title: "Inside a voice call",
    question: "When will my order arrive?",
    stages: ["Speech", "Reasoning", "Reply"],
    trace: ["Transcribe the caller’s question.", "Look up the sample order and prepare a response.", "Your order is on the way. Delivery is expected on Friday."],
    project: systems[0],
    tradeoff: "A pipeline with separate speech and language models lets me change one provider at a time. Direct speech-to-speech removes intermediate handoffs. Both paths still need a way to manage simultaneous calls.",
  },
  {
    slug: "rag", name: "RAG", title: "Check an answer against its source",
    question: "How long do I have to return a jacket?",
    stages: ["Retrieve", "Rerank", "Verify"],
    trace: ["Find two passages about jackets and returns.", "Rank the return window above the care instructions.", "You have 30 days from delivery. Source: Returns policy, §2."],
    challenge: "Remove the returns policy",
    fallback: ["Only the jacket care guide is available.", "The guide mentions jackets but says nothing about returns.", "I can’t verify the return window. Please share the returns policy."],
    project: systems[1],
    tradeoff: "Keyword matching helps with exact product names. Vector search covers paraphrases. Reranking takes another model call, so I use the strongest passages as evidence for a separate answer check.",
  },
  {
    slug: "mcp", name: "MCP", title: "Follow a tool request",
    question: "What is the status of order A104?",
    stages: ["Select", "Authorize", "Execute"],
    trace: ["Select orders.get with order_id = A104.", "The support role has orders:read permission.", "A104 · In transit · Estimated delivery Friday."],
    challenge: "Use a restricted role",
    fallback: ["Select orders.get with order_id = A104.", "The guest role lacks orders:read permission.", "Access denied. The tool was never called."],
    project: systems[3],
    tradeoff: "Generating definitions from schemas saves repetitive integration work. Exposing every operation would grant too much access, so teams select and approve the tools they publish.",
  },
  {
    slug: "agents", name: "Multi-agent", title: "Coordinate a team of agents",
    question: "Prepare a morning handover from tickets and release notes.",
    stages: ["Plan", "Delegate", "Combine"],
    trace: ["Split the handover into ticket triage and release review.", "The support agent finds two open issues. The release agent finds one deployment.", "Morning handover · Two open issues and one deployment to review."],
    challenge: "Simulate a release worker timeout",
    fallback: ["Split the handover into ticket triage and release review.", "The support agent returns two issues. The release agent times out.", "Partial handover · Two open issues. Release status unknown, retry release review."],
    project: {
      title: "Independent AI agent platform",
      summary: "I built a platform for scheduling agents and connecting them to tools like Slack and Google Sheets.",
      detail: "I separated the API, scheduler, workers and notifications. A lead agent delegates tasks to specialists. I used A2A for discovery and communication, MCP for tools and encrypted storage for integration tokens.",
      stack: "FastAPI · PostgreSQL · Redis · A2A · MCP",
    },
    tradeoff: "Separate workers can scale independently of the API. This creates a coordination problem when a worker is late. The simulation illustrates one option, returning partial results with the missing source clearly identified.",
  },
]

export type Lab = typeof labs[number]
