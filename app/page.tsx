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
				<ProjectSection defaultOpen={index === 0} key={project.id} project={project} tone={index} />
            ))}
            <section className="px-5 pb-2 pt-8 min-[761px]:px-8" aria-labelledby="more-work-title">
              <div className="mx-auto max-w-240">
                <h2 id="more-work-title" className="m-0 text-[clamp(24px,3vw,30px)] font-semibold">More work</h2>
              </div>
            </section>
            {moreProjects.map((project, index) => (
              <ProjectSection key={project.id} project={project} tone={featuredProjects.length + index} />
            ))}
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
