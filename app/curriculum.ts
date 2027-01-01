/**
 * The learning path. docs/curriculum.md explains it, and this file drives the app.
 *
 * IDs are used in links and in saved progress, so never change one after it is online.
 */
/** Its text is in app/content/<lesson id>/<topic id>.mdx. */
export type Topic = { id: string; title: string };

type PlannedLesson = { title: string };
/** `minutes` is set where a lesson is planned as one sitting. */
export type ReadyLesson = { title: string; id: string; topics: Topic[]; minutes?: number };
export type Lesson = PlannedLesson | ReadyLesson;

export type Token = { text: string; kind: "given" | "written" | "gone" | "outline" | "empty" };
export type Module = { title: string; needs: string; tokens: Token[]; lessons: Lesson[] };
export type LaterModule = { title: string; covers: string; lessonCount: number };

export const isReady = (lesson: Lesson): lesson is ReadyLesson => "topics" in lesson;

export const part1: Module[] = [
  {
    title: "Foundations",
    needs: "basic programming",
    tokens: [
      { text: "The", kind: "given" },
      { text: "build", kind: "given" },
      { text: "failed", kind: "written" },
    ],
    lessons: [
      {
        id: "ai-and-llms",
        title: "AI, machine learning, deep learning and LLMs",
        topics: [
          { id: "what-is-ai", title: "What do people mean by “AI”?" },
          { id: "rules", title: "Rules written by people" },
          { id: "machine-learning", title: "Machine learning: rules learned from data" },
          { id: "deep-learning", title: "Deep learning" },
          { id: "generative-ai", title: "Generative AI and LLMs" },
          { id: "try-it", title: "Try it: place real products" },
          { id: "check", title: "Check yourself" },
          { id: "explain", title: "Explain it in one minute" },
        ],
      },
      {
        id: "neural-networks",
        title: "Neural networks",
        topics: [
          { id: "recognize", title: "How can numbers recognize anything?" },
          { id: "data", title: "Turning data into numbers" },
          { id: "neuron", title: "One neuron: weights, bias and sum" },
          { id: "activation", title: "Activation functions" },
          { id: "layers", title: "Layers" },
          { id: "parameters", title: "Parameters, and what “7B” means" },
          { id: "try-it", title: "Try it: change the weights" },
          { id: "code", title: "In code: a tiny network" },
          { id: "check", title: "Check yourself" },
          { id: "explain", title: "Explain it in one minute" },
        ],
      },
      {
        id: "how-networks-learn",
        title: "How a neural network learns",
        topics: [
          { id: "weights", title: "Who sets the weights?" },
          { id: "targets", title: "Training data and targets" },
          { id: "loss", title: "Loss: measuring the error" },
          { id: "gradient-descent", title: "Gradient descent" },
          { id: "backpropagation", title: "Backpropagation" },
          { id: "batches", title: "Batches, epochs and learning rate" },
          { id: "overfitting", title: "Overfitting, and testing on new data" },
          { id: "try-it", title: "Try it: train a small network" },
          { id: "check", title: "Check yourself" },
          { id: "explain", title: "Explain it in one minute" },
        ],
      },
      {
        id: "next-token",
        title: "Language models: predicting the next token",
        topics: [
          { id: "new-sentence", title: "How can a program write a new sentence?" },
          { id: "language-model", title: "What a language model does" },
          { id: "n-grams", title: "Start by counting: n-grams" },
          { id: "try-it", title: "Try it: predict the next token" },
          { id: "writing", title: "Writing a sentence, one token at a time" },
          { id: "to-llms", title: "From n-grams to LLMs" },
          { id: "code", title: "In code: build a small one" },
          { id: "check", title: "Check yourself" },
          { id: "explain", title: "Explain it in one minute" },
        ],
      },
    ],
  },
  {
    title: "Inside the transformer",
    needs: "Module 1",
    tokens: [
      { text: "token", kind: "given" },
      { text: "iz", kind: "given" },
      { text: "ation", kind: "given" },
    ],
    lessons: [
      { title: "Tokenization" },
      { title: "Embeddings" },
      { title: "Attention: the idea" },
      { title: "Attention: query, key and value" },
      { title: "The full transformer" },
    ],
  },
  {
    title: "How LLMs are trained",
    needs: "Modules 1 and 2",
    tokens: [
      { text: "base model", kind: "outline" },
      { text: "assistant", kind: "written" },
    ],
    lessons: [
      { title: "Pretraining" },
      { title: "From text predictor to assistant" },
      { title: "Fine-tuning, LoRA and distillation" },
    ],
  },
  {
    title: "How LLMs run",
    needs: "Modules 2 and 3",
    tokens: [
      { text: "old", kind: "gone" },
      { text: "old", kind: "gone" },
      { text: "new", kind: "given" },
      { text: "new", kind: "given" },
      { text: "", kind: "empty" },
    ],
    lessons: [
      { title: "Inference, KV cache and speed" },
      { title: "Sampling: temperature, top-k, top-p" },
      { title: "Context window and its problems" },
      { title: "Reasoning models" },
    ],
  },
  {
    title: "Limits and model choice",
    needs: "Modules 3 and 4",
    tokens: [
      { text: "Sounds right", kind: "written" },
      { text: "True?", kind: "outline" },
    ],
    lessons: [
      { title: "Hallucination" },
      { title: "Knowledge cutoff and memory" },
      { title: "Benchmarks and choosing a model" },
    ],
  },
];

export const part2: LaterModule[] = [
  { title: "APIs and prompting", covers: "Requests, prompts, streaming, structured output, cost", lessonCount: 6 },
  { title: "Evaluation", covers: "Test sets, graders, regression tests", lessonCount: 3 },
  { title: "RAG", covers: "Search by meaning, chunking, answers with citations", lessonCount: 4 },
  { title: "Tools and agents", covers: "Tool calling, workflows, the agent loop, MCP", lessonCount: 4 },
  { title: "Security", covers: "Prompt injection, permissions, data leaks", lessonCount: 2 },
  { title: "Production", covers: "Architecture, AI user experience, monitoring, final project", lessonCount: 4 },
];

/** The second path: using AI in daily engineering work. No lesson needs another one first. */
export const engineering: Module[] = [
  {
    title: "Prompts and context",
    needs: "nothing",
    tokens: [
      { text: "Goal", kind: "given" },
      { text: "Context", kind: "given" },
      { text: "Done when", kind: "outline" },
    ],
    lessons: [
      {
        id: "instructions-and-context",
        title: "How language models process instructions and context",
        minutes: 45,
        topics: [
          { id: "why-it-did-that", title: "Why did the agent do that?" },
          { id: "context-window", title: "The context window: all the model has" },
          { id: "evidence", title: "Everything on the page is evidence" },
          { id: "gaps", title: "How the model fills a gap" },
          { id: "limits", title: "Agreement, old knowledge and long sessions" },
          { id: "try-it", title: "Try it: what can the model see?" },
          { id: "apply", title: "Apply it: read your own prompt as the model does" },
          { id: "check", title: "Check yourself and interview questions" },
          { id: "revise", title: "Revise in five minutes" },
        ],
      },
      {
        id: "task-prompts",
        title: "Effective prompts and acceptance criteria",
        minutes: 40,
        topics: [
          { id: "wrong-filter", title: "The prompt that built the wrong filter" },
          { id: "six-parts", title: "The six parts of a task prompt" },
          { id: "acceptance-criteria", title: "Acceptance criteria: an observable finish line" },
          { id: "how-much", title: "How much to write, and where this fails" },
          { id: "try-it", title: "Try it: find the missing part" },
          { id: "apply", title: "Apply it: one real change in your project" },
          { id: "check", title: "Check yourself and interview questions" },
          { id: "revise", title: "Revise in five minutes" },
        ],
      },
      {
        id: "context-engineering",
        title: "Context engineering and token management",
        minutes: 40,
        topics: [
          { id: "long-session", title: "The session that got worse after two hours" },
          { id: "point-paste-tell", title: "Point, paste or tell" },
          { id: "what-to-give", title: "What to give and what to leave out" },
          { id: "tokens", title: "Tokens: what fills the window and what it costs" },
          { id: "keeping-useful", title: "Keeping a long session useful" },
          { id: "try-it", title: "Try it: point, paste, tell or leave out" },
          { id: "apply", title: "Apply it: one long task with a handoff" },
          { id: "check", title: "Check yourself and interview questions" },
          { id: "revise", title: "Revise in five minutes" },
        ],
      },
      {
        id: "structured-outputs",
        title: "Structured outputs and examples",
        minutes: 45,
        topics: [
          { id: "unusable-answer", title: "The answer you could not use" },
          { id: "ask-for-shape", title: "Ask for a shape" },
          { id: "examples", title: "Examples: show, do not describe" },
          { id: "for-programs", title: "Output a program can read" },
          { id: "check-shape-content", title: "Check the shape, then check the content" },
          { id: "try-it", title: "Try it: choose the shape for six requests" },
          { id: "apply", title: "Apply it: one review, for you and for a program" },
          { id: "check", title: "Check yourself and interview questions" },
          { id: "revise", title: "Revise in five minutes" },
        ],
      },
      { title: "Task decomposition and planning" },
      { title: "Debugging incorrect AI responses" },
    ],
  },
  {
    title: "Coding agents",
    needs: "Module 1",
    tokens: [
      { text: "plan", kind: "written" },
      { text: "edit", kind: "written" },
      { text: "verify", kind: "outline" },
    ],
    lessons: [
      { title: "Claude Code, Codex and coding agents" },
      { title: "Repository instructions and persistent context" },
      { title: "Skills, tools, MCP, hooks and subagents" },
    ],
  },
  {
    title: "Engineering work",
    needs: "Modules 1 and 2",
    tokens: [
      { text: "diff", kind: "written" },
      { text: "Review", kind: "outline" },
    ],
    lessons: [
      { title: "Understanding unfamiliar codebases" },
      { title: "AI-assisted feature development" },
      { title: "AI-assisted debugging and testing" },
      { title: "Reviewing AI-generated code" },
      { title: "Architecture and technical decisions with AI" },
    ],
  },
  {
    title: "Scale and safety",
    needs: "Modules 1 and 2",
    tokens: [
      { text: "agent", kind: "written" },
      { text: "agent", kind: "written" },
      { text: "merge", kind: "outline" },
    ],
    lessons: [
      { title: "Agent workflows and parallel development" },
      { title: "Security, privacy, permissions and prompt injection" },
      { title: "Evaluation, reliability, cost and performance" },
    ],
  },
  {
    title: "Interviews",
    needs: "any earlier module",
    tokens: [
      { text: "Explain", kind: "given" },
      { text: "your", kind: "given" },
      { text: "choice", kind: "given" },
    ],
    lessons: [{ title: "AI-assisted coding interviews and practical assessments" }],
  },
];

/** One of the two learning paths. They are independent: neither needs the other. */
export type PathInfo = {
  id: string;
  title: string;
  about: string;
  /** Its own page, with the list of lessons. */
  home: string;
  /** "Needed first" where lessons build on each other, "Helpful first" where they do not. */
  needsLabel: string;
  tokens: Token[];
  modules: Module[];
  /** Lessons that are planned but not listed one by one yet. */
  laterLessons: number;
};

export const understandPath: PathInfo = {
  id: "understand",
  title: "Understand and build AI",
  about: "How an LLM works inside, then how to build one into a real app.",
  home: "/understand",
  needsLabel: "Needed first",
  tokens: part1[0]!.tokens,
  modules: part1,
  laterLessons: part2.reduce((sum, m) => sum + m.lessonCount, 0),
};

export const engineeringPath: PathInfo = {
  id: "engineering",
  title: "AI-assisted engineering",
  about: "Use Claude Code, Codex and other coding agents well at work, check what they write, and handle AI-assisted interviews.",
  home: "/engineering",
  needsLabel: "Helpful first",
  tokens: [
    { text: "Goal", kind: "given" },
    { text: "Done when", kind: "given" },
    { text: "diff", kind: "written" },
    { text: "Review", kind: "outline" },
  ],
  modules: engineering,
  laterLessons: 0,
};

export const learningPaths = [understandPath, engineeringPath];

export const lessonsIn = (path: PathInfo) => path.modules.flatMap((module) => module.lessons);

export const topicPath = (lessonId: string, topicId: string) => `/lessons/${lessonId}/${topicId}`;

/** A topic, with everything needed to show where the reader is. */
export type Place = { path: string; learningPath: PathInfo; lesson: ReadyLesson; topic: Topic; number: number };

export const places: Place[] = learningPaths.flatMap((learningPath) =>
  lessonsIn(learningPath)
    .filter(isReady)
    .flatMap((lesson) =>
      lesson.topics.map((topic, i) => ({ path: topicPath(lesson.id, topic.id), learningPath, lesson, topic, number: i + 1 })),
    ),
);

/** Finds the topic for a link. Returns undefined if the link is unknown. */
export const findPlace = (path: string | null) => places.find((place) => place.path === path?.replace(/\/$/, ""));
