import radiation_truck from "/radiation_truck.png";
import { useLanguage, type Language } from "@/store/language";

export interface Content {
	title: string;
	description: string;
	context: string;
}

export interface PartProps {
	content: {
		[key in Language]: Content;
	};
	gradient: string;
}

export default function Part({ content, gradient }: PartProps) {
	const language = useLanguage((s) => s.language);

	return (
		<section className="flex flex-col justify-center items-center w-full">
			<div className="h-dvh w-full relative flex justify-center items-center overflow-hidden">
				<img className="h-full w-full object-cover" src={radiation_truck} alt="" />
				<h1 className="text-5xl font-semibold text-white absolute italic">{content[language].title}</h1>
			</div>
			<article className="h-dvh w-full flex flex-col justify-around items-center max-w-4xl py-18">
				<h1 className="text-5xl font-semibold text-white italic">{content[language].title}</h1>
				<p className="text-sm md:text-xl text-center font-light text-white">{content[language].description}</p>
				<p className="text-sm md:text-xl text-center font-light text-white">{content[language].context}</p>
				<div className={`w-60 h-1.5 bg-white ${gradient}`}></div>
			</article>
		</section>
	);
}
