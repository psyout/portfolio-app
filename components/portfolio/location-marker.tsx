'use client';

import { MapPin } from 'lucide-react';

export function LocationMarker({ location }: { location: string }) {
	return (
		<div className='flex items-center gap-3'>
			<span className='hero-location-marker relative grid size-11 shrink-0 place-items-center rounded-full border-portfolio-lime/70 bg-portfolio-sea-glass text-portfolio-title'>
				<MapPin
					size={21}
					strokeWidth={1.9}
					aria-hidden='true'
				/>
			</span>

			<p className='m-0 leading-tight'>
				<span className='hero-location-label block text-[0.7rem] font-semibold uppercase tracking-[.14em] text-portfolio-text/50'>Based in</span>
				<span className='hero-location-value mt-1 block text-[0.9rem] text-portfolio-text/80 font-semibold'>{location}</span>
			</p>
		</div>
	);
}
