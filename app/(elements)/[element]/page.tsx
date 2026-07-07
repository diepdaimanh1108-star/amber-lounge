import type { Metadata } from 'next';
import { elements } from '@/lib/data/elements';
import Hero from '@/components/Hero';
import Story from '@/components/Story';
import Mood from '@/components/Mood';
import Fragrance from '@/components/Fragrance';
import Reminder from '@/components/Reminder';
import Journal from '@/components/Journal';
import Playlist from '@/components/Playlist';
import RelatedCollection from '@/components/RelatedCollection';

export async function generateMetadata({
  params,
}: {
  params: { element: string };
}): Promise<Metadata> {
  const element = elements.find((e) => e.id.toLowerCase() === params.element.toLowerCase());
  return {
    title: `${element?.name} | Amber Lounge`,
    description: element?.story.substring(0, 160),
  };
}

export function generateStaticParams() {
  return elements.map((element) => ({
    element: element.id.toLowerCase(),
  }));
}

export default function ElementPage({
  params,
}: {
  params: { element: string };
}) {
  const element = elements.find((e) => e.id.toLowerCase() === params.element.toLowerCase());

  if (!element) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <h1 className="font-serif text-4xl font-light">Element not found</h1>
      </div>
    );
  }

  return (
    <main className="relative">
      <Hero element={element} />
      <Story element={element} />
      <Mood element={element} />
      <Fragrance element={element} />
      <Reminder element={element} />
      <Journal element={element} />
      <Playlist elementId={element.id} elementName={element.name} />
      <RelatedCollection currentElementId={element.id} />
    </main>
  );
}
