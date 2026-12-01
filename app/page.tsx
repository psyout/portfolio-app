import { AboutSection } from "@/components/portfolio/about-section";
import { CapabilitiesSection } from "@/components/portfolio/capabilities-section";
import { ContactSection } from "@/components/portfolio/contact-section";
import { HeroSection } from "@/components/portfolio/hero-section";
import { ExperienceSection } from "@/components/portfolio/experience-section";
import { ProjectSection } from "@/components/portfolio/project-section";
import { SiteHeader } from "@/components/portfolio/site-header";
import { SiteFooter } from "@/components/portfolio/site-footer";
import { WorkIntro } from "@/components/portfolio/work-intro";
import MotionReveal from '@/components/ui/motion-reveal';
import { projects } from "@/data/portfolio";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const featuredProjectIds = new Set(['puretide', 'vansippy', 'andes-builders', 'instock']);
const featuredProjects = projects.filter((project) => featuredProjectIds.has(project.id));
const moreProjects = projects.filter((project) => !featuredProjectIds.has(project.id));

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <AboutSection />
        <div className="work-field">
          <div className="pb-[clamp(72px,9vw,112px)]">
            <MotionReveal>
              <WorkIntro />
            </MotionReveal>
            {featuredProjects.map((project, index) => (
				<ProjectSection defaultOpen={index === 0} key={project.id} project={project} tone={index} />
            ))}
            <section className="px-5 pt-14 min-[761px]:px-8" aria-labelledby="more-work-title">
              <div className="mx-auto max-w-240 border-t border-portfolio-line pt-10">
                <h2 id="more-work-title" className="m-0 text-[clamp(24px,3vw,34px)] font-semibold">More work</h2>
                <p className="mt-2 max-w-150 text-portfolio-text/70">Earlier projects across interface design, React, and API development.</p>
                <div className="mt-7 grid gap-3 min-[700px]:grid-cols-3">
                  {moreProjects.map((project) => (
                    <Link key={project.id} href={`/projects/${project.id}`} className="group flex min-h-36 flex-col justify-between rounded-2xl border border-portfolio-line bg-portfolio-surface p-5 no-underline transition-colors hover:border-portfolio-title hover:bg-portfolio-sea-glass">
                      <span className="text-xs font-semibold uppercase tracking-[.12em] text-portfolio-title">{project.type}</span>
                      <span className="flex items-end justify-between gap-3 text-xl font-semibold"><span>{project.title}</span><ArrowUpRight size={20} aria-hidden="true" className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </div>
          <ExperienceSection />
        </div>
        <CapabilitiesSection />
        <ContactSection />
        <SiteFooter />
      </main>
    </>
  );
}
