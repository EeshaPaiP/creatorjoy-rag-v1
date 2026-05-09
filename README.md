# CreatorJoy Analyst

A cross-platform Retrieval-Augmented Generation (RAG) tool for content creators to analyze and compare social media content from YouTube, Instagram, and Facebook. This Next.js application uses AI-powered analysis to provide insights on hooks, visual pacing, engagement potential, and actionable tips for improving content strategy.

## Features

- Cross-Platform Analysis: Compare content from YouTube (with transcript fetching), Instagram Reels, and Facebook videos.
- AI-Powered Insights: Leverages Groq's LLaMA model for intelligent comparison and recommendations.
- Real-Time Streaming: Get analysis results streamed in real-time for a smooth user experience.
- Modern UI: Built with Tailwind CSS for a sleek, responsive interface.
- TypeScript Support: Fully typed for better development experience and reliability.

## Tech Stack

- Frontend: Next.js 16, React 19, TypeScript
- Styling: Tailwind CSS
- AI Integration: Groq SDK (LLaMA 3.3 70B model)
- Content Fetching: YouTube Transcript API for video transcripts
- Deployment: Ready for Vercel or any Node.js hosting platform

## Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- A Groq API key (sign up at [groq.com](https://groq.com))

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/creatorjoy-rag-v1.git
   cd creatorjoy-rag-v1
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. Create a `.env.local` file in the root directory and add your Groq API key:
   ```
   GROQ_API_KEY=your_groq_api_key_here
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. Enter two URLs from YouTube, Instagram, or Facebook in the input fields.
2. Click "Analyze" to start the comparison.
3. View the streamed AI analysis, including a "Winning" verdict and 3 actionable tips.

### Supported Platforms

- YouTube: Fetches video transcripts for detailed analysis.
- Instagram: Analyzes based on short-form content patterns.
- Facebook: Focuses on shareability and demographic engagement.

## API

The application includes a single API endpoint:

- `POST /api/analyze`: Accepts `urlA` and `urlB` in the request body, fetches content, and streams AI analysis.

## Development

- `npm run build`: Build the application for production.
- `npm run start`: Start the production server.
- `npm run lint`: Run ESLint for code quality checks.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is private and proprietary.
