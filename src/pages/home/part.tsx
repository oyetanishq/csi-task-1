import { useLanguage, type Language } from "@/store/language";

export interface Data {
	title: string;
	description: string;
	context: string;
}

export interface Content {
	data: { [key in Language]: Data };
	image: string;
}

export interface PartProps {
	content: Content;
	gradient: string;
}

export default function Part({ content, gradient }: PartProps) {
	const language = useLanguage((s) => s.language);

	return (
		<section className="flex flex-col justify-center items-center w-full">
			<div className="h-dvh w-full relative flex justify-center items-center overflow-hidden">
				<img className="h-full w-full object-cover blur-xs" src={content.image} alt="" />
				<h1 className="text-5xl font-semibold lg:font-bold text-white text-shadow-[10px] absolute italic px-6 lg:px-8">{content.data[language].title}</h1>
			</div>
			<article className="w-full flex flex-col justify-center items-center gap-8 md:gap-12 max-w-4xl py-18 px-6 lg:px-8">
				<h1 className="text-5xl text-center font-semibold text-white italic">{content.data[language].title}</h1>
				<p className="text-sm md:text-xl text-center font-light text-white">{content.data[language].description}</p>
				<p className="text-sm md:text-xl text-center font-light text-white">{content.data[language].context}</p>
				<div className={`w-60 h-1.5 bg-white ${gradient}`}></div>
			</article>
		</section>
	);
}
