import { useState, useEffect, useRef, useCallback } from 'react';
import skillsData from '../data/skills';

const AUTOPLAY_MS = 4500;
const FADE_MS = 250; // Match the CSS transition duration

// The original rotating skills slideshow, modernized: categories are real
// tab buttons, arrows are always visible, autoplay pauses while hovered or
// focused, stops for good once the visitor picks a tab, and never runs for
// users who prefer reduced motion. Small screens get every group stacked.
function SkillsSlideshow() {
	const [index, setIndex] = useState(0);
	const [isFading, setIsFading] = useState(false);
	const [paused, setPaused] = useState(false);
	const [autoplay, setAutoplay] = useState(
		() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches
	);
	const fadeTimeoutRef = useRef(null);
	const tabRefs = useRef([]);

	const goTo = useCallback((nextIndexFn) => {
		clearTimeout(fadeTimeoutRef.current);
		setIsFading(true);
		fadeTimeoutRef.current = setTimeout(() => {
			setIndex(nextIndexFn);
			setIsFading(false);
		}, FADE_MS);
	}, []);

	const next = useCallback(() => goTo((i) => (i + 1) % skillsData.length), [goTo]);
	const prev = useCallback(() => goTo((i) => (i - 1 + skillsData.length) % skillsData.length), [goTo]);

	// User interaction ends autoplay so the content doesn't move under them.
	const userGo = (fn) => {
		setAutoplay(false);
		fn();
	};

	useEffect(() => {
		if (!autoplay || paused) return undefined;
		const t = setTimeout(next, AUTOPLAY_MS);
		return () => clearTimeout(t);
	}, [index, autoplay, paused, next]);

	useEffect(() => () => clearTimeout(fadeTimeoutRef.current), []);

	// Arrow-key navigation between tabs (WAI-ARIA tabs pattern).
	const onTabKeyDown = (e) => {
		let target = null;
		if (e.key === 'ArrowRight') target = (index + 1) % skillsData.length;
		if (e.key === 'ArrowLeft') target = (index - 1 + skillsData.length) % skillsData.length;
		if (e.key === 'Home') target = 0;
		if (e.key === 'End') target = skillsData.length - 1;
		if (target === null) return;
		e.preventDefault();
		userGo(() => goTo(() => target));
		tabRefs.current[target]?.focus();
	};

	const current = skillsData[index];

	return (
		<div className="container">
			<div
				className="card skills-slideshow reveal"
				onMouseEnter={() => setPaused(true)}
				onMouseLeave={() => setPaused(false)}
				onFocus={() => setPaused(true)}
				onBlur={() => setPaused(false)}
			>
				<div className="skills-tabs" role="tablist" aria-label="Skill categories">
					{skillsData.map((cat, i) => (
						<button
							key={cat.category}
							ref={(el) => { tabRefs.current[i] = el; }}
							type="button"
							role="tab"
							id={`skills-tab-${i}`}
							aria-selected={i === index}
							aria-controls="skills-panel"
							tabIndex={i === index ? 0 : -1}
							className={`skills-tab${i === index ? ' active' : ''}`}
							onClick={() => userGo(() => goTo(() => i))}
							onKeyDown={onTabKeyDown}
						>
							{cat.category}
						</button>
					))}
				</div>

				<div className="skills-stage">
					<button type="button" className="arrow" onClick={() => userGo(prev)} aria-label="Previous category">
						&#8592;
					</button>
					<div
						id="skills-panel"
						role="tabpanel"
						aria-labelledby={`skills-tab-${index}`}
						className={`skills-content${isFading ? ' fading' : ''}`}
					>
						<h3 className="category-title">{current.category}</h3>
						<ul className="skills-list">
							{current.items.map((skill) => (
								<li key={skill} className="skill-pill">{skill}</li>
							))}
						</ul>
					</div>
					<button type="button" className="arrow" onClick={() => userGo(next)} aria-label="Next category">
						&#8594;
					</button>
				</div>

				{autoplay && (
					<div className="skills-progress" aria-hidden="true">
						<span key={`${index}`} className={paused ? 'paused' : ''} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />
					</div>
				)}
			</div>

			{/* Small screens: every group stacked, no carousel. */}
			<div className="skills-stacked">
				{skillsData.map((cat) => (
					<div key={cat.category} className="card reveal">
						<h3 className="category-title">{cat.category}</h3>
						<ul className="skills-list">
							{cat.items.map((skill) => (
								<li key={skill} className="skill-pill">{skill}</li>
							))}
						</ul>
					</div>
				))}
			</div>
		</div>
	);
}

export default SkillsSlideshow;
