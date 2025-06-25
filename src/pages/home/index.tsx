import Header from "@/components/header";

import Part from "@/pages/home/part";
import ScrollSpy from "@/pages/home/scroll-spy";

import { data } from "@/data/information_portal";

export default function Home() {
	return (
		<div className="min-h-dvh bg-[#121212] flex flex-col justify-start items-center relative">
			<Header />
			<ScrollSpy />

			{data.map((content, index) => (
				<Part key={index} index={index} content={content} />
			))}

			<div className="h-16 w-full bg-black flex justify-center items-center">
				<p className="text-gray-100 text-xs sm:text-sm">Copyright © 2025 All rights reserved</p>
			</div>
		</div>
	);
}
