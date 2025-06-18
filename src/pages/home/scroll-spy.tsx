import { useEffect, useState } from "react";

const Circle = ({ atHere = false }) => (
	<div className={`h-2 sm:h-3 w-2 sm:w-3 rounded-full border border-white/30 backdrop-blur-sm ${atHere ? "bg-white" : "bg-white/10"}`}></div>
);

export default function ScrollSpy() {
	const [whichPage, setWhichPage] = useState(0);
	const totalPages = 3;

	useEffect(() => {
		const updateWhichPage = () => {
			const scrollTop = window.scrollY;
			const scrollHeight = document.documentElement.scrollHeight;
			const clientHeight = window.innerHeight;

			// Total scrollable area
			const scrollable = scrollHeight - clientHeight;

			// Prevent division by zero
			if (scrollable === 0) {
				setWhichPage(0);
				return;
			}

			// Calculate page index
			const scrollRatio = scrollTop / scrollable;
			const pageIndex = Math.floor(scrollRatio * totalPages);

			setWhichPage(pageIndex);
		};

		window.addEventListener("scroll", updateWhichPage);
		updateWhichPage(); // Run on mount too

		return () => window.removeEventListener("scroll", updateWhichPage);
	}, []);

	return (
		<div className="fixed z-[100] top-1/2 left-5 md:left-8 -translate-y-1/2 flex flex-col justify-center items-center gap-3">
			{Array.from({ length: totalPages }).map((_, index) => (
				<Circle key={index} atHere={whichPage === index} />
			))}
		</div>
	);
}
