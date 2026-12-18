/**
 * The learning path. docs/curriculum.md explains it, and this file drives the app.
 *
 * IDs are used in links and in saved progress, so never change one after it is online.
 */
/** Its text is in app/content/<lesson id>/<topic id>.mdx. */
export type Topic = { id: string; title: string };

type PlannedLesson = { title: string };
export type ReadyLesson = { title: string; id: string; topics: Topic[] };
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

export const readyLessons = part1.flatMap((module) => module.lessons).filter(isReady);

export const topicPath = (lessonId: string, topicId: string) => `/lessons/${lessonId}/${topicId}`;

/** A topic, with everything needed to show where the reader is. */
export type Place = { path: string; lesson: ReadyLesson; topic: Topic; number: number };

export const places: Place[] = readyLessons.flatMap((lesson) =>
  lesson.topics.map((topic, i) => ({ path: topicPath(lesson.id, topic.id), lesson, topic, number: i + 1 })),
);

/** Finds the topic for a link. Returns undefined if the link is unknown. */
export const findPlace = (path: string | null) => places.find((place) => place.path === path?.replace(/\/$/, ""));
