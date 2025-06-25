import { useLanguage, type Language } from "@/store/language";
import gsap from "gsap";
import { SplitText } from "gsap/all";
import { useGSAP } from "@gsap/react";
import ScrollTrigger from "gsap/ScrollTrigger";

import { useRef } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText);

export interface Data {
	title: string;
	description: string;
	context: string;
}

export interface Content {
	data: { [key in Language]: Data };
	image: string;
	gradient?: string;
}

export interface PartProps {
	content: Content;
	index: number;
}

export default function Part({ content, index }: PartProps) {
	const language = useLanguage((s) => s.language);
	const container = useRef(null);

	useGSAP(() => {
		const ctx = gsap.context(() => {
			const heroSplit = new SplitText(".title", { type: "words" });

			gsap.from(heroSplit.words, {
				yPercent: 100,
				duration: 1,
				ease: "expo.out",
				stagger: 0.06,
				opacity: 0,
			});

			const sections = [
				new SplitText(".article-section-1", { type: "lines" }),
				new SplitText(".article-section-2", { type: "lines" }),
				new SplitText(".article-section-3", { type: "lines" }),
			];

			sections.forEach((s, i) => {
				gsap.from(s.lines, {
					scrollTrigger: {
						trigger: `.article-section-${i + 1}`,
						start: "top 80%",
						toggleActions: "play reverse play reverse",
					},
					opacity: 0.01,
					yPercent: 100,
					duration: 1,
					ease: "expo.out",
					stagger: 0.06,
				});
			});
		}, container);

		return () => ctx.revert();
	}, []);

	return (
		<section ref={container} className="h-[200vh] w-full relative bg-black text-white">
			{/* Title Section - Fixed/Pinned */}
			<div className="sticky top-0 h-dvh w-full flex justify-center items-center overflow-hidden">
				<img className="absolute h-full w-full object-cover blur-xs -z-10" src={content.image} alt="" />
				<h1 className="title text-5xl font-semibold lg:font-bold text-white text-shadow-[10px] italic px-6 lg:px-8 text-center z-10">
					{content.data[language].title}
				</h1>
			</div>

			{/* Scrollable Article */}
			<article
				className={`absolute backdrop-blur-3xl top-[100vh] h-dvh w-full flex flex-col justify-center items-center gap-8 md:gap-12 max-w-5xl py-18 px-12 lg:px-16 ${
					index & 1 ? "right-0" : "left-0"
				}`}
			>
				<h1 className="article-section-1 text-5xl text-center font-semibold italic">{content.data[language].title}</h1>
				{content.data[language].description.split("\n").map((line) => (
					<p className="article-section-2 text-sm md:text-xl text-center font-light">{line}</p>
				))}
				<p className="article-section-3 text-sm md:text-xl text-center font-light">{content.data[language].context}</p>
				{content.gradient && <div className={`w-60 h-1.5 bg-white ${content.gradient}`}></div>}
			</article>
		</section>
	);
}
