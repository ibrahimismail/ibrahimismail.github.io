/** Fades sections in as they enter the viewport. The styles live in global.css. */
const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (still || !('IntersectionObserver' in window)) {
	items.forEach((el) => el.classList.add('is-in'));
} else {
	const io = new IntersectionObserver(
		(entries) => {
			for (const entry of entries) {
				if (entry.isIntersecting) {
					entry.target.classList.add('is-in');
					io.unobserve(entry.target);
				}
			}
		},
		{ rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
	);
	items.forEach((el) => io.observe(el));
}
