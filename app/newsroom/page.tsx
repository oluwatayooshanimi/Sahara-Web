import type { Metadata } from "next";
import { NewsGrid } from "@/components/news-grid";
import { PageHero } from "@/components/page-hero";

export const metadata: Metadata = { title: "Newsroom", description: "Read updates and stories from across Sahara Group." };

export default function NewsroomPage() {
  return <><PageHero eyebrow="Newsroom" title="Newsroom" intro="Explore the latest from the world of Sahara." /><section className="px-5 py-20 sm:px-8 lg:px-11"><div className="mx-auto max-w-[1380px]"><NewsGrid showSummary /></div></section></>;
}
