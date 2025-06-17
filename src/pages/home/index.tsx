import Header from "@/components/header";

import Part from "@/pages/home/part";
import ScrollSpy from "@/pages/home/scroll-spy";

import { environmental_impact, know_your_rights, news, ucil } from "@/data/information_portal";

export default function Home() {
	return (
		<div className="min-h-dvh bg-[#121212] flex flex-col justify-start items-center relative">
			<Header />
			<ScrollSpy />

			<Part content={ucil} gradient="bg-gradient-to-r from-red-200 to-indigo-400" />
			<Part content={know_your_rights} gradient="bg-gradient-to-r from-red-200 to-indigo-400" />
			<Part content={environmental_impact} gradient="bg-gradient-to-r from-red-200 to-teal-600" />
			<Part content={news} gradient="bg-gradient-to-r from-red-200 to-indigo-400" />

			<div className="h-16 w-full bg-black flex justify-center items-center">
				<p className="text-gray-100 text-xs sm:text-sm">Copyright © 2025 All rights reserved</p>
			</div>
		</div>
	);
}
