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
				<ProjectSection defaultOpen={index === 0} key={project.id} lastInGroup={index === featuredProjects.length - 1} project={project} tone={index} />
            ))}
            <section className="mt-10 py-8 min-[761px]:mt-14 min-[761px]:py-10" aria-labelledby="more-work-title">
              <div className="px-5 min-[761px]:px-8">
                <div className="mx-auto max-w-240 border-b border-portfolio-line pb-5">
                  <p className="m-0 text-[11px] font-bold uppercase tracking-[.16em] text-portfolio-title">Additional projects · {moreProjects.length}</p>
                  <h2 id="more-work-title" className="mb-0 mt-2 text-[clamp(25px,3vw,32px)] font-semibold">More work</h2>
                  <p className="mb-0 mt-2 max-w-150 text-[14px] leading-relaxed text-portfolio-text/70">Earlier projects across interface design, React, and API development.</p>
                </div>
              </div>
              {moreProjects.map((project, index) => (
                <ProjectSection key={project.id} lastInGroup={index === moreProjects.length - 1} project={project} tone={featuredProjects.length + index} secondary />
              ))}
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
