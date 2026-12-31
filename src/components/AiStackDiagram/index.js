import styles from './styles.module.css';

const coreLayers = [
  {
    num: '01',
    title: 'Model Training & Customization',
    href: '#1-model-training--customization-layer',
    items: [
      'Post-training: SFT, DPO, RLHF, RLVR',
      'PEFT: LoRA / QLoRA',
      'Local models: Ollama',
      'Capability matching (Vellum)',
    ],
  },
  {
    num: '02',
    title: 'Model Layer',
    href: '#2-model-layer',
    items: [
      'Provider & tier selection',
      'Gateways: LiteLLM, Prisma AIRS (ex-Portkey)',
      'Routing, fallbacks & cost control',
      'Access control, PII & governance',
    ],
  },
  {
    num: '03',
    title: 'Context Engineering & Retrieval',
    href: '#3-context-engineering--knowledge-retrieval',
    items: [
      'Prompting & prompt caching',
      'Structured output (Pydantic / LangChain)',
      'Chunking, embeddings, vector search & RAG',
      'Short-term & long-term memory',
    ],
  },
  {
    num: '04',
    title: 'Agentic Layer',
    href: '#4-agentic-layer',
    items: [
      'Harness (LangChain ecosystem)',
      'Orchestration: loops, retries (LangGraph)',
      'Tool integration: MCP & custom tools',
      'Multi-agent: A2A protocol & CrewAI',
    ],
  },
];

const crossCuttingPillars = [
  {
    num: '05',
    title: 'Quality & Reliability',
    href: '#5-quality--reliability',
    items: ['Observability & tracing', 'LangSmith & OpenTelemetry', 'Systematic Evals'],
  },
  {
    num: '06',
    title: 'Safety & Security',
    href: '#6-safety--security',
    items: [
      'Guardrails & AI security',
      'Human-in-the-loop (HITL)',
      'Workload & rejection-rate tracking',
    ],
  },
];

export default function AiStackDiagram() {
  return (
    <figure className={styles.diagram} aria-label="Seven-layer AI engineering stack architecture">
      <div className={styles.headerRow}>
        <span className={styles.kicker}>Architecture Map</span>
        <span className={styles.hint}>Click any layer to jump to details</span>
      </div>

      <div className={styles.grid}>
        <div className={styles.coreColumn}>
          {coreLayers.map((layer, idx) => (
            <div key={layer.num} className={styles.layerWrap}>
              <a href={layer.href} className={styles.layerCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.badge}>{layer.num}</span>
                  <span className={styles.cardTitle}>{layer.title}</span>
                </div>
                <div className={styles.chips}>
                  {layer.items.map((item) => (
                    <span key={item} className={styles.chip}>
                      {item}
                    </span>
                  ))}
                </div>
              </a>
              {idx < coreLayers.length - 1 && (
                <div className={styles.connector} aria-hidden="true">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={styles.pillarsColumn}>
          <div className={styles.pillarsLabel}>Cross-cutting across runtime</div>
          <div className={styles.pillarsStack}>
            {crossCuttingPillars.map((pillar) => (
              <a key={pillar.num} href={pillar.href} className={styles.pillarCard}>
                <div className={styles.cardHeader}>
                  <span className={styles.badge}>{pillar.num}</span>
                  <span className={styles.cardTitle}>{pillar.title}</span>
                </div>
                <ul className={styles.pillarList}>
                  {pillar.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </a>
            ))}
          </div>
        </div>
      </div>

      <a href="#7-deployment--llmops" className={styles.baseCard}>
        <div className={styles.cardHeader}>
          <span className={styles.badge}>07</span>
          <span className={styles.cardTitle}>Deployment &amp; LLMOps Foundation</span>
        </div>
        <div className={styles.chips}>
          <span className={styles.chip}>Amazon Bedrock AgentCore</span>
          <span className={styles.chip}>Google Vertex AI</span>
          <span className={styles.chip}>Managed runtimes, scaling &amp; operations</span>
        </div>
      </a>
    </figure>
  );
}
