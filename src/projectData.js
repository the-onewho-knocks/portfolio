// Pin order follows the public profile.
export const PROJECTS = [
  {
    name: 'HexaFinance',
    live: 'https://hexafinance.onrender.com/',
    architectureImage: {
      source: 'https://github.com/user-attachments/assets/f1c453d2-a4e0-4810-a902-79700046ae4a',
      cached: 'assets/projects/hexafinance-architecture.webp'
    },
    stars: 18,
    description: 'Portfolio management and financial simulation with a Go core and a separate AI research service.',
    stack: ['Go', 'Chi', 'React', 'TypeScript', 'Python', 'FastAPI', 'LangGraph', 'PostgreSQL', 'Redis'],
  },
  {
    name: 'PipelineForge',
    architectureImage: {
      source: 'https://github.com/user-attachments/assets/d4587570-be1b-4ddd-a740-c56176df2f28',
      cached: 'assets/projects/pipelineforge-architecture.webp'
    },
    stars: 9,
    description: 'An asynchronous ingestion pipeline for GitHub Trending, with metrics and alerting.',
    stack: ['Go', 'RabbitMQ', 'PostgreSQL', 'Prometheus', 'Grafana'],
  },
  {
    name: 'grid-wars',
    architectureImage: {
      source: 'https://github.com/user-attachments/assets/e4b26a7b-ec31-4e7d-a679-d1e6444c2333',
      cached: 'assets/projects/grid-wars-architecture.webp'
    },
    stars: 6,
    description: 'A real-time multiplayer grid where players compete to capture tiles.',
    stack: ['React', 'JavaScript', 'Go', 'Chi', 'PostgreSQL', 'Redis Pub/Sub', 'WebSockets'],
  },
  {
    name: 'finance-sentiment-analysis',
    description: 'A pipeline for classifying sentiment in Reddit finance discussions and displaying results in a dashboard.',
    stack: ['Python', 'PRAW', 'pandas', 'NumPy', 'NLTK', 'scikit-learn', 'FastAPI', 'Prometheus', 'Grafana'],
  },
  {
    name: 'CodeSage',
    stars: 8,
    description: 'A DSA learning assistant that identifies problem patterns and reveals hints progressively.',
    stack: ['Python', 'FastAPI', 'Gemini API', 'Pydantic', 'SQLite', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    name: 'no-as-a-service-in-go',
    stars: 11,
    description: 'A small Go API that returns a randomly selected rejection reason.',
    stack: ['Go', 'net/http', 'JSON'],
  },
  {
    name: 'TaskFlow',
    live: 'https://the-onewho-knocks.github.io/TaskFlow/',
    description: 'Organize tasks on a board, track progress and keep a record of coding practice.',
    stack: ['Java 17', 'Spring Boot', 'PostgreSQL', 'Redis', 'JWT', 'OpenAPI'],
  },
];
