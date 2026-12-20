export const INTERVIEW_TOPICS = [
  { value: 'Python & Async', label: 'Python & Async' },
  { value: 'C++20 & Memory', label: 'C++20 & Memory Management' },
  { value: 'DBMS & SQL', label: 'DBMS & SQL Indexing' },
  { value: 'DSA & Graphs', label: 'Data Structures & Algorithms' },
];

export const DIFFICULTY_LEVELS = [
  { value: 'Beginner', label: 'Beginner' },
  { value: 'Intermediate', label: 'Intermediate' },
  { value: 'Advanced', label: 'Advanced' },
];

export const SAMPLE_QUESTIONS = [
  {
    id: 'q1',
    text: 'Walk me through how you structured async retry workers in your FastAPI pipeline without blocking the event loop.',
  },
  {
    id: 'q2',
    text: "How does Python's Global Interpreter Lock (GIL) affect CPU-bound vs I/O-bound concurrency, and when would you offload work to a process pool?",
  },
  {
    id: 'q3',
    text: 'How would you diagnose a slow PostgreSQL query in production, and what trade-offs come with adding a composite index?',
  },
  {
    id: 'q4',
    text: 'Explain the trade-offs between optimistic and pessimistic locking when handling concurrent updates to the same database row.',
  },
];

