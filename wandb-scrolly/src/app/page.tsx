import { ScrollStory } from "@/components/ScrollStory";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-background selection:bg-wandb-gold/30 selection:text-wandb-gold">
      <ScrollStory />
    </main>
  );
}
