import { ArrowUpRight, Github, Globe2 } from 'lucide-react';
import Link from 'next/link';
import type { Project } from '@/data/portfolio';
import MotionReveal from '@/components/ui/motion-reveal';
import { HighlightedText } from './highlighted-text';
import { LazyProjectGallery } from './lazy-project-gallery';
import { ProjectAccordion } from './project-accordion';
import { TechnologyStack } from './technology-stack';
import { darkButton } from './styles';

type ProjectSectionProps = {
	defaultOpen?: boolean;
	lastInGroup?: boolean;
	project: Project;
	secondary?: boolean;
	tone: number;
};

export function ProjectSection({ defaultOpen = false, lastInGroup = false, project, secondary = false, tone }: ProjectSectionProps) {
	const panelId = `${project.id}-details`;

	return (
		<article
			className='scroll-mt-6 px-5 min-[761px]:px-8'
			id={project.id}>
			<h2 className='sr-only'>{project.title}</h2>
			<ProjectAccordion
				defaultOpen={defaultOpen}
				lastInGroup={lastInGroup}
				panelId={panelId}
				secondary={secondary}
				tone={tone}
				summary={
					<>
						<div className='col-start-1 row-start-1 min-w-0'>
							{project.status && (
								<span className='mb-4 inline-flex items-center gap-2 rounded-full border-portfolio-mint bg-portfolio-mint/20 px-2.5 py-1 text-[9px] font-bold uppercase tracking-[.12em] text-portfolio-title'>
									<span
										className='relative flex size-2'
										aria-hidden='true'>
										<span className='absolute inline-flex size-full animate-ping rounded-full bg-portfolio-turquoise opacity-60' />
										<span className='relative inline-flex size-2 rounded-full bg-portfolio-turquoise' />
									</span>
									{project.status}
								</span>
							)}
							<span className={`block font-semibold uppercase tracking-[.14em] text-portfolio-title ${secondary ? 'text-[11px]' : 'text-[12px]'}`}>{project.type}</span>
							<span
								className={`title-font mt-0.5 block font-semibold leading-tight tracking-[-.035em] text-portfolio-text/80 ${secondary ? 'text-[clamp(22px,2vw,25px)]' : 'text-[clamp(26px,2.1vw,28px)]'}`}>
								{project.title}
							</span>
						</div>

						<ul
							className='col-span-2 col-start-1 row-start-2 m-0 flex list-none flex-wrap gap-2 p-0 max-[759px]:hidden min-[760px]:col-span-1 min-[760px]:col-start-2 min-[760px]:row-start-1'
							aria-label={`${project.title} technology stack`}>
							{project.details.map((technology) => (
								<li
									className='rounded-full  border-portfolio-mint bg-portfolio-mint/30 px-3 py-1.5 text-[11px] font-semibold text-portfolio-text/75 transition-colors duration-300 even:border-portfolio-lime/70 even:bg-portfolio-lime/18 &:nth-[3n]:border-portfolio-tertiary/55 &:nth-[3n]:bg-portfolio-tertiary/15 group-hover:border-portfolio-turquoise/55'
									key={technology}>
									{technology}
								</li>
							))}
						</ul>
					</>
				}>
				<div className={`${lastInGroup ? '' : 'border-b border-portfolio-line'} pb-12 pt-2 md:pt-4`}>
					<div className='grid gap-5 px-1 pb-8 min-[760px]:grid-cols-[.45fr_1.55fr] min-[760px]:items-start min-[760px]:gap-12'>
						<p className='m-0 border-l-4 border-portfolio-lime py-1 pl-4 text-[13px] font-bold uppercase tracking-[.14em] text-portfolio-title'>Case study</p>
						<p className='m-0 max-w-155 text-[clamp(0.9rem,2vw,1rem)] font-regular leading-normal text-portfolio-text/75 text-pretty'>{project.intro}</p>
					</div>

					<MotionReveal frame>
						<LazyProjectGallery
							project={project.title}
							slides={project.slides}
							tone={tone}
						/>
					</MotionReveal>

					<div className='grid grid-cols-[minmax(0,7fr)_minmax(200px,3fr)] gap-x-[clamp(44px,7vw,84px)] px-1 pt-10 max-[760px]:grid-cols-1 max-[760px]:gap-y-8'>
						<div className='max-[760px]:order-1'>
							<p className='m-0 text-[16px] font-bold uppercase tracking-[.14em]'>Overview</p>
							<p className='mb-0 mt-4 text-[16px] leading-normal text-portfolio-text/70 text-pretty'>
								<HighlightedText
									highlights={project.highlights}
									text={project.story}
								/>
							</p>
							{project.description && (
								<p className='mb-0 mt-4 text-[16px] leading-normal text-portfolio-text/70 text-pretty'>
									<HighlightedText
										highlights={project.highlights}
										text={project.description}
									/>
								</p>
							)}
						</div>
						<div className='max-[760px]:order-2'>
							<p className='m-0 text-[16px] font-bold uppercase tracking-[.14em]'>Stack</p>
							<div className='mt-4 border-t border-portfolio-line pt-5'>
								<TechnologyStack
									items={project.details}
									project={project.title}
									tooltips
								/>
							</div>
						</div>
						<div className='flex flex-wrap gap-3 min-[761px]:col-start-1 min-[761px]:row-start-2 min-[761px]:mt-7 max-[760px]:order-3'>
							{!secondary && (
								<Link
									className={darkButton}
									href={`/projects/${project.id}`}>
									Read case study{' '}
									<ArrowUpRight
										size={16}
										className='ml-1.5'
										aria-hidden='true'
									/>
								</Link>
							)}
							{project.githubUrl && (
								<a
									className={darkButton}
									href={project.githubUrl}
									target='_blank'
									rel='noreferrer'>
									Source code{' '}
									<Github
										size={16}
										className='ml-1.5'
										aria-hidden='true'
									/>
								</a>
							)}
							{project.liveUrl && (
								<a
									className={darkButton}
									href={project.liveUrl}
									target='_blank'
									rel='noreferrer'>
									View site{' '}
									<Globe2
										size={16}
										className='ml-1.5'
										aria-hidden='true'
									/>
								</a>
							)}
						</div>
					</div>
				</div>
			</ProjectAccordion>
		</article>
	);
}
