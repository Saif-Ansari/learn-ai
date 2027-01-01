# Curriculum

Two independent paths. **Understand and build AI** has 42 lessons in two parts, listed first. **AI-assisted engineering** has 18 lessons, listed at the end. **Module → Lesson → Topic.** **Part 1 is the focus now, and Module 1 is built first.**

No jumps: a lesson uses only what earlier lessons taught, or what "Needed first" lists.

## Part 1: Understand LLMs

### Module 1: Foundations
**Needed first:** basic programming

| # | Lesson | Covers | Playground |
|---|---|---|---|
| 1 | AI, machine learning, deep learning and LLMs | How they relate, and where LLMs fit | Place real products in the right group |
| 2 | Neural networks | Numbers in, numbers out: neurons, layers, parameters | Change the weights and watch the output |
| 3 | How a neural network learns | Loss, gradient descent, backpropagation, overfitting | Train a small network |
| 4 | Language models: predicting the next token | Probability of the next token, n-grams, why LLMs do better | Guess the next token, then see the model's chances |

#### Topics in Module 1

| Lesson 1 | Lesson 2 | Lesson 3 | Lesson 4 |
|---|---|---|---|
| What do people mean by "AI"? | How can numbers recognize anything? | Who sets the weights? | How can a program write a new sentence? |
| Rules written by people | Turning data into numbers | Training data and targets | What a language model does |
| Machine learning: rules learned from data | One neuron: weights, bias and sum | Loss: measuring the error | Start by counting: n-grams |
| Deep learning | Activation functions | Gradient descent | Try it: predict the next token |
| Generative AI and LLMs | Layers | Backpropagation | Writing a sentence, one token at a time |
| Try it: place real products | Parameters, and what "7B" means | Batches, epochs and learning rate | From n-grams to LLMs |
| Check yourself | Try it: change the weights | Overfitting, and testing on new data | In code: build a small one |
| Explain it in one minute | In code: a tiny network | Try it: train a small network | Check yourself |
| | Check yourself | Check yourself | Explain it in one minute |
| | Explain it in one minute | Explain it in one minute | |

The topics for each later module are listed and agreed before its lessons are written.

### Module 2: Inside the transformer
**Needed first:** Module 1

| # | Lesson | Covers | Playground |
|---|---|---|---|
| 5 | Tokenization | Byte pair encoding, vocabulary, code and other languages | Live tokenizer |
| 6 | Embeddings | Tokens as vectors, similarity, position | Find which words sit close together |
| 7 | Attention: the idea | Using earlier tokens, attention weights | Change a word and see the attention move |
| 8 | Attention: query, key and value | The calculation, step by step; several heads | Step through one calculation |
| 9 | The full transformer | Feed-forward layers, residual connections, stacked blocks, logits, softmax | Follow one token from input to output |

### Module 3: How LLMs are trained
**Needed first:** Modules 1 and 2

| # | Lesson | Covers | Playground |
|---|---|---|---|
| 10 | Pretraining | Learning from large amounts of text, base models | Compare a base model with an assistant |
| 11 | From text predictor to assistant | Instruction tuning (SFT), learning from preferences (RLHF, DPO) | Write examples and choose better answers |
| 12 | Fine-tuning, LoRA and distillation | Adapting a model, making smaller ones | Choose the right method for a case |

### Module 4: How LLMs run
**Needed first:** Modules 2 and 3

| # | Lesson | Covers | Playground |
|---|---|---|---|
| 13 | Inference, KV cache and speed | Prefill, decode, time to first token, batching | Turn the cache on and off |
| 14 | Sampling | Temperature, top-k, top-p | Change the settings and run again |
| 15 | Context window and its problems | What fits, growing cost, lost details, context rot | Fill a context window |
| 16 | Reasoning models | How they are trained, thinking tokens, when they help | Compare quality, time and cost |

### Module 5: Limits and model choice
**Needed first:** Modules 3 and 4

| # | Lesson | Covers | Playground |
|---|---|---|---|
| 17 | Hallucination | Why it happens, what reduces it | Find the unsupported claims |
| 18 | Knowledge cutoff and memory | Stateless models, how chat memory works | See what is sent on every turn |
| 19 | Benchmarks and choosing a model | What scores show and hide | Choose a model for three real cases |

## Part 2: Build with LLMs

Planned in detail after Part 1 is finished. One task board app grows through every module.

| Module | Lessons | Needed first |
|---|---|---|
| **6. APIs and prompting** | 20. The request and a safe setup<br>21. Prompt and context engineering<br>22. Streaming<br>23. Structured output<br>24. Errors, limits and retries<br>25. Tokens, cost and prompt caching | Part 1; JavaScript or Python; HTTP; JSON |
| **7. Evaluation** | 26. Why AI needs different tests, and a first test set<br>27. Graders: code, people, and an LLM as judge<br>28. Regression tests and error analysis | Module 6; basic testing |
| **8. RAG** | 29. Semantic search and vector databases<br>30. Preparing and chunking documents<br>31. The full RAG pipeline, with citations<br>32. Evaluating and fixing RAG | Modules 6 and 7; basic SQL |
| **9. Tools and agents** | 33. Tool calling<br>34. Workflow patterns<br>35. The agent loop<br>36. Model Context Protocol (MCP) | Modules 6 and 7; API design |
| **10. Security** | 37. Threats and prompt injection<br>38. Permissions, human approval and data leaks | Modules 8 and 9; basic web security |
| **11. Production** | 39. Architecture, and choosing prompting, RAG or fine-tuning<br>40. AI user experience<br>41. Observability and reliability<br>42. Final project | Modules 6 to 10; deployment basics |

## Extras

Not needed for the path. Add them only if there is a good reason: data and scaling laws; model size and hosting; bias, inconsistency and sycophancy; hybrid search and reranking; agent memory; multi-agent systems.

## Where to learn what is needed first

| Subject | Official guide |
|---|---|
| Python basics | [Python tutorial](https://docs.python.org/3/tutorial/) |
| TypeScript basics | [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro.html) |
| HTTP | [MDN: HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP) |
| JSON | [MDN: Working with JSON](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/JSON) |
| SSE | [MDN: Server-sent events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events) |
| A small Python backend | [FastAPI tutorial](https://fastapi.tiangolo.com/tutorial/) |
| Databases and SQL | [PostgreSQL tutorial](https://www.postgresql.org/docs/current/tutorial.html) |

Add guides for the other topics when their module is planned.

## Sources

Use these first. Add others only when they are the original source.

| Source | Use it for |
|---|---|
| [Claude docs](https://platform.claude.com/docs/en/home) | Model behavior, API, tools, structured output |
| [OpenAI developer docs](https://developers.openai.com/) and [cookbook](https://developers.openai.com/cookbook) | API, examples, testing |
| [Stanford CS336](http://cs336.stanford.edu/) | How language models are built and trained |
| [Hugging Face LLM course](https://huggingface.co/learn/llm-course/chapter1/1) | Transformers, tokens, fine-tuning, inference |
| [Hugging Face agents course](https://huggingface.co/learn/agents-course/unit0/introduction) | Agents and tools |
| [Google: introduction to LLMs](https://developers.google.com/machine-learning/crash-course/llm) | Language models and n-grams |
| [LLM101n outline](https://github.com/karpathy/LLM101n) | Order of topics only. The course was never finished. |
| [Building effective agents](https://www.anthropic.com/engineering/building-effective-agents) | Workflows and agents. From 2024; its own page says parts are outdated. |
| [Context engineering](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) | What to put in the context |
| [Evals for agents](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents) | Testing AI |
| [Model Context Protocol](https://modelcontextprotocol.io/) | MCP |
| Original papers | Attention, scaling, RLHF, LoRA and similar topics |
| [OWASP Top 10 for LLM applications 2026](https://genai.owasp.org/top-10-for-llm-applications-2026/) | Security |

Each lesson lists the exact pages it was checked against.

## Before a lesson is published

Use the checklist in [lesson-format.md](lesson-format.md).

## Path 2: AI-assisted engineering

18 lessons in 5 modules, for developers who use coding agents such as Claude Code and Codex at work. Each lesson is one session of 30 to 45 minutes. The lessons can be read in any order, and none needs the first path. "Helpful first" is a suggestion only.

### Module 1: Prompts and context
**Helpful first:** some use of a chat assistant or a coding agent

| # | Lesson |
|---|---|
| 1 | How language models process instructions and context |
| 2 | Effective prompts and acceptance criteria |
| 3 | Context engineering and token management |
| 4 | Structured outputs and examples |
| 5 | Task decomposition and planning |
| 6 | Debugging incorrect AI responses |

#### Topics in lesson 1

1. Why did the agent do that?
2. The context window: all the model has
3. Everything on the page is evidence
4. How the model fills a gap
5. Agreement, old knowledge and long sessions
6. Try it: what can the model see?
7. Apply it: read your own prompt as the model does
8. Check yourself and interview questions
9. Revise in five minutes

#### Topics in lesson 2

1. The prompt that built the wrong filter
2. The six parts of a task prompt
3. Acceptance criteria: an observable finish line
4. How much to write, and where this fails
5. Try it: find the missing part
6. Apply it: one real change in your project
7. Check yourself and interview questions
8. Revise in five minutes

#### Topics in lesson 3

1. The session that got worse after two hours
2. Point, paste or tell
3. What to give and what to leave out
4. Tokens: what fills the window and what it costs
5. Keeping a long session useful
6. Try it: point, paste, tell or leave out
7. Apply it: one long task with a handoff
8. Check yourself and interview questions
9. Revise in five minutes

#### Topics in lesson 4

1. The answer you could not use
2. Ask for a shape
3. Examples: show, do not describe
4. Output a program can read
5. Check the shape, then check the content
6. Try it: choose the shape for six requests
7. Apply it: one review, for you and for a program
8. Check yourself and interview questions
9. Revise in five minutes

The topics of each later lesson are agreed before it is written.

### Module 2: Coding agents

| # | Lesson |
|---|---|
| 7 | Claude Code, Codex and coding agents |
| 8 | Repository instructions and persistent context |
| 9 | Skills, tools, MCP, hooks and subagents |

### Module 3: Engineering work

| # | Lesson |
|---|---|
| 10 | Understanding unfamiliar codebases |
| 11 | AI-assisted feature development |
| 12 | AI-assisted debugging and testing |
| 13 | Reviewing AI-generated code |
| 14 | Architecture and technical decisions with AI |

### Module 4: Scale and safety

| # | Lesson |
|---|---|
| 15 | Agent workflows and parallel development |
| 16 | Security, privacy, permissions and prompt injection |
| 17 | Evaluation, reliability, cost and performance |

### Module 5: Interviews

| # | Lesson |
|---|---|
| 18 | AI-assisted coding interviews and practical assessments |
