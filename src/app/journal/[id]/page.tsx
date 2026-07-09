import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ARTICLES } from "@/constants/journal";

type Props = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return ARTICLES.map((article) => ({ id: article.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const article = ARTICLES.find((item) => item.id === id);

  if (!article) {
    return { title: "Article Not Found | YogaSattva" };
  }

  return {
    title: `${article.title} | YogaSattva Journal`,
    description: article.excerpt,
  };
}

export default async function JournalArticlePage({ params }: Props) {
  const { id } = await params;
  const article = ARTICLES.find((item) => item.id === id);

  if (!article) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#FDFBF7] text-text-primary">
      <Header />
      <article>
        <section className="pt-32 md:pt-40 pb-16">
          <Container size="md">
            <Link
              href="/journal"
              className="text-[10px] uppercase tracking-[0.25em] font-semibold text-accent-sage-dark hover:text-text-primary transition-colors mb-8 inline-block"
            >
              Journal
            </Link>
            <h1 className="font-display text-4xl md:text-6xl tracking-tight font-light leading-[1.08] mb-6">
              {article.title}
            </h1>
            <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.2em] font-semibold text-text-secondary mb-10">
              <span>{article.category}</span>
              <span className="w-1 h-1 rounded-full bg-accent-gold" />
              <span>{article.date}</span>
              <span className="w-1 h-1 rounded-full bg-accent-gold" />
              <span>{article.readTime}</span>
            </div>
          </Container>

          <Container size="lg">
            <div className="relative aspect-[16/9] md:aspect-[21/9] overflow-hidden rounded-sm">
              <Image
                src={article.image}
                alt={article.title}
                fill
                preload
                sizes="100vw"
                className="object-cover"
              />
            </div>
          </Container>
        </section>

        <section className="pb-24 md:pb-32">
          <Container size="md">
            <div className="font-body text-base md:text-lg text-text-secondary leading-relaxed space-y-6">
              <p className="font-display text-2xl md:text-3xl italic text-text-primary leading-snug">
                {article.excerpt}
              </p>
              <p>
                At YogaSattva, practice begins with attention. We ask what the body is communicating before we choose intensity, duration, or shape.
              </p>
              <p>
                This reflection is part of our ongoing journal for students, members, and guides who want their practice to feel grounded in real life.
              </p>
              <p>
                If this theme resonates, our journey finder can translate it into a program, guide, and first booking path.
              </p>
            </div>

            <div className="mt-12 border-t border-border/50 pt-8 flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
              <span className="font-display italic text-text-secondary">
                By {article.author}
              </span>
              <Button asChild className="bg-text-primary text-white hover:bg-text-secondary">
                <Link href="/journeys">
                  Find Your Practice
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </Button>
            </div>
          </Container>
        </section>
      </article>
    </main>
  );
}
