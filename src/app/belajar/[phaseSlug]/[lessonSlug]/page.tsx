import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  getAdjacentLessons,
  getAllLessonsFlat,
  getLessonBySlugs,
} from "@/data/curriculum";
import { LessonWorkspace } from "@/components/learn/LessonWorkspace";

interface LessonPageProps {
  params: Promise<{
    phaseSlug: string;
    lessonSlug: string;
  }>;
}

export async function generateStaticParams() {
  return getAllLessonsFlat().map(({ phase, lesson }) => ({
    phaseSlug: phase.slug,
    lessonSlug: lesson.slug,
  }));
}

export async function generateMetadata({ params }: LessonPageProps): Promise<Metadata> {
  const { phaseSlug, lessonSlug } = await params;
  const match = getLessonBySlugs(phaseSlug, lessonSlug);
  if (!match) return { title: "Materi Tidak Ditemukan — GotoDev" };
  return {
    title: `${match.lesson.title} — Fase ${match.phase.number} | GotoDev`,
    description: match.lesson.subtitle,
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { phaseSlug, lessonSlug } = await params;
  const match = getLessonBySlugs(phaseSlug, lessonSlug);
  if (!match) notFound();

  const { prev, next } = getAdjacentLessons(match.lesson.id);

  return (
    <LessonWorkspace
      phase={match.phase}
      lesson={match.lesson}
      prevLesson={prev}
      nextLesson={next}
    />
  );
}
