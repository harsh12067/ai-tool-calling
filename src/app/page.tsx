import ChatContainer from '../components/chat-container';

export const metadata = {
  title: 'AI Tool-Calling Generative UI Hub',
  description: 'Production-quality server action tool calling with Next.js, Vercel AI SDK, and shadcn/ui states.',
};

export default function Home() {
  return (
    <main className="flex flex-col flex-1 h-screen overflow-hidden">
      <ChatContainer />
    </main>
  );
}
