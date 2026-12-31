import type { Metadata } from "next";
import { Answers } from "@/components/home/answers";
import { Contact } from "@/components/home/contact";
import { Experience } from "@/components/home/experience";
import { Hero } from "@/components/home/hero";
import { Stack } from "@/components/home/stack";
import { VideoPlayer } from "@/components/home/video";
import { Work } from "@/components/home/work";
import { JsonLd } from "@/components/json-ld";
import { Section } from "@/components/section";
import { video } from "@/content/profile";
import { site } from "@/content/site";
import { homeGraph } from "@/lib/json-ld";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  path: "/",
  title: site.title,
  description: site.description,
  image: { url: "/og.png", alt: "Manikanta Sriram, frontend and Python full-stack developer in Hyderabad" },
  type: "profile",
});

export default function Home() {
  return (
    <>
      <JsonLd data={homeGraph()} />
      <Hero />
      <Work />
      <Experience />
      <Stack />
      <Section id="video" title="I also edit video" intro={video.intro}>
        <VideoPlayer />
      </Section>
      <Answers />
      <Contact />
    </>
  );
}
