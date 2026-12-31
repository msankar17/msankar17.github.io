---
sidebar_position: 1
title: AI Engineering Stack & Layers
---

import AiStackDiagram from '@site/src/components/AiStackDiagram';

# AI Engineering Stack & Layers

Building a production AI application is rarely just calling a model API.
Like a modern data platform, an AI system is a stack of distinct layers —
from model customization and routing, through context and agent
orchestration, to cross-cutting quality, safety, and LLMOps. This page is
the map of those seven layers; deeper notes on individual layers will
build out from here.

<AiStackDiagram />

## 1. Model training & customization layer

Before picking an API endpoint or building an agent, it helps to
understand how models are adapted, run locally, and differentiated by
capability.

1. **Custom model training & fine-tuning.** When off-the-shelf models
   aren't enough, post-training stages shape a base model for a specific
   domain or behavior:
   - **Post-training objectives:** **SFT** (Supervised Fine-Tuning) to
     teach instruction following and formatting; **DPO** (Direct
     Preference Optimization) and **RLHF** (Reinforcement Learning from
     Human Feedback) for human preference alignment; and **RL with
     verifiable rewards (RLVR)** for reasoning-heavy tasks (math, code)
     where outputs can be checked programmatically.
   - **Parameter-efficient fine-tuning (PEFT):** **LoRA** and **QLoRA**
     are the techniques used to execute those fine-tuning stages at a
     fraction of the GPU memory required for full-weight updates.
2. **Local models.** Tools like **Ollama** make it straightforward to run
   open-weight models locally — ideal for hands-on learning,
   experimentation, and personal use cases without API costs or sending
   data externally.
3. **Understanding model capabilities.** Match the model class to the
   problem rather than treating all models as interchangeable: reasoning
   models, image generation models, and general chat models each shine in
   different workloads. Resources like [Vellum](https://www.vellum.ai/)
   are useful for side-by-side model comparisons and benchmarking.

## 2. Model layer

Once you know what kind of model you need, the model layer governs how
applications call models reliably, securely, and cost-effectively.

4. **Model selection.** Choose the right model for the specific use case
   across providers and model tiers, balancing capability and latency
   requirements against cost.
5. **Model routing & gateway.** Put an AI gateway in front of model
   providers — tools like **LiteLLM** or **Prisma AIRS AI Gateway**
   (formerly Portkey, now part of Palo Alto Networks). This is the right
   layer to centralize cross-cutting inference concerns:
   - **Reliability engineering** (retries, fallbacks, routing across
     providers)
   - **Model access control**
   - **Cost management**
   - **Framework & data security** (for example, blocking PII from
     leaving your boundary)
   - **Governance**

## 3. Context engineering & knowledge retrieval

A model is only as useful as the context placed in front of it at
inference time.

6. **Prompting & structured output.** Core techniques include **prompt
   engineering**, **prompt caching** (to cut latency and token costs on
   repeated context), and enforcing **structured output** so downstream
   code receives predictable, typed schemas instead of free-form text.
   **Pydantic** is the standard Python library for defining and
   validating those schemas, paired with provider-native structured
   outputs or **LangChain**'s `with_structured_output()` (and carried
   into stateful **LangGraph** workflows in the agentic layer).
7. **Retrieval & RAG fundamentals.** Grounding responses in your own data
   depends on understanding **transformer-based embedding models** (the
   same transformer architecture that powers modern LLMs), **chunking and
   embedding logic**, **vector search**, and end-to-end **RAG**
   (Retrieval-Augmented Generation) patterns.
8. **Memory.** Managing state across turns and sessions through
   **short-term memory** (current conversation/working context) and
   **long-term memory** (persisted knowledge across interactions).

## 4. Agentic layer

The agentic layer turns single model calls into multi-step systems that
can plan, call tools, and collaborate.

9. **Harness.** The runtime layer wrapped around the model that handles
   orchestration, reliability, state, and supporting plumbing — the
   **LangChain** ecosystem is a prominent example to evaluate here.
10. **Orchestration.** Controlling stateful execution flow across steps,
    including **loops**, branching, and **retries** when tool calls or
    intermediate outputs fail (for example, using **LangGraph** with
    Pydantic-validated state).
11. **Tool integration.** Connecting models vertically to external
    systems, data sources, and APIs through **MCP (Model Context
    Protocol)** and custom tool implementations.
12. **Multi-agent design.** Coordinating specialized agents horizontally
    using interoperability standards like the **A2A (Agent2Agent)
    protocol** and multi-agent frameworks such as **CrewAI**.

## 5. Quality & reliability

Because model outputs are probabilistic, quality and reliability span
across the runtime layers rather than sitting at a single step.

13. **Observability.** End-to-end **tracing** and telemetry across
    prompts, retrievals, tool calls, and latency/cost metrics — using
    tools like **LangSmith** and **OpenTelemetry**.
14. **Evals.** Systematic evaluations to verify that model and agent
    outputs actually meet requirements — both before shipping and as
    prompts, models, or retrieval logic change.

## 6. Safety & security

Guardrails and human oversight keep autonomous behavior within safe
operating bounds.

15. **Guardrails & AI/model security.** Enforcing input/output policies,
    preventing prompt injection or unsafe outputs, and securing the model
    surface area.
16. **Human-in-the-loop (HITL).** Essential for **irreversible changes**.
    Beyond simply inserting an approval step, track **human reviewer
    workload** and **rejection rates** — if reviewers approve everything
    without pushing back, automation bias has turned the review gate into
    rubber-stamping.

## 7. Deployment & LLMOps

17. **Production platforms & LLMOps.** Moving from prototypes to managed,
    repeatable production operations — evaluating cloud-native platforms
    such as **Amazon Bedrock AgentCore** (runtime, MCP gateway, memory,
    identity, policy, and observability) and **Google Vertex AI** for
    operating models and agents at scale.
