// Case study copy follows the saved repository READMEs in assets/projects.
export const stories = {
  HexaFinance: {
    title: 'HexaFinance', type: 'Financial simulation & equity research',
    explanation: "When you simulate a trade, the Go service records the transaction and updates your holdings. As prices change, you can see how each position affects your portfolio. For a closer look at one stock, a separate Python service gathers company filings and market news to build a research report.",
    intro: 'Simulate buying and selling stocks, track expenses and watch how market moves affect net worth. A separate research service brings SEC filings, financial statements and news into the same workflow.',
  },
  PipelineForge: {
    title: 'PipelineForge', type: 'GitHub Trending data pipeline',
    explanation: "A collector sends each trending repository to a RabbitMQ queue. A separate worker picks up the entries and saves them in PostgreSQL. If the worker slows down, the queue starts to grow. The dashboard helps you spot that backlog and check whether processing has caught up.",
    intro: 'PipelineForge collects GitHub Trending entries and turns each observation into a structured database record. Operators can follow the data from collection to storage in Grafana.',
  },
  'grid-wars': {
    title: 'Grid Wars', type: 'Real-time multiplayer territory game',
    explanation: "When you claim a tile, the server saves its new owner in PostgreSQL. Redis shares the change across game servers, and each server sends it to connected players through WebSockets. That lets opponents see your move without refreshing the board.",
    intro: 'Players claim tiles on a global grid and see other players take territory in real time. Each move travels from the React board to the Go backend and back to connected players.',
  },
  'finance-sentiment-analysis': {
    title: 'Finance Sentiment', type: 'Machine learning & data visualization',
    explanation: "The pipeline cleans each post and gives more weight to words that distinguish it from other posts. It then compares several models to see how well they recognize sentiment. The dashboard shows the predicted tone and a confidence score so you can spot uncertain results.",
    intro: 'The pipeline collects posts from finance communities on Reddit and classifies their tone as positive, neutral or negative. A live dashboard displays the results through a FastAPI service.',
  },
  CodeSage: {
    title: 'CodeSage', type: 'AI learning assistant',
    explanation: "For example, suppose you need to find two numbers that add up to a target. The first hint asks what number would complete the pair. A later hint suggests keeping track of numbers you have already seen. You decide when to reveal each clue and write the solution yourself.",
    intro: 'CodeSage helps learners work through data structures and algorithms problems. It explains the question in plain language, identifies the underlying pattern and offers three levels of hints.',
  },
  'no-as-a-service-in-go': {
    title: 'No as a Service', type: 'Go HTTP API',
    explanation: "The Go server loads a list of excuses from a file when it starts. Each request picks one at random and returns it in a JSON field called “reason”. A chat bot can read that field and post the excuse directly.",
    intro: 'Send a GET request to /no and get a random excuse back. One possible response involves staying home to keep the couch from floating away.',
  },
  TaskFlow: {
    title: 'TaskFlow', type: 'Task management & coding practice',
    intro: 'TaskFlow brings daily tasks and coding practice into one workspace. Switch between a list and a board to see what is planned, in progress or complete.',
    explanation: 'Move a task between columns to update its status. The overview shows how much work remains. In Practice, mark problems as solved to build an activity history. Guest changes stay in your browser, while the Spring Boot API handles signed-in task management.'
  }
};
