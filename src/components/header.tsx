import { useLanguage } from "@/store/language";
import information_portal from "/imformation_portal.png";

export default function Header() {
	const { language, switchLanguage } = useLanguage();

	return (
		<header className={`fixed inset-x-0 top-0 z-50 duration-300`}>
			<nav className="flex items-center justify-between p-6 lg:px-8">
				<a href="/" className="-m-1.5 p-1.5">
					<span className="sr-only">Information Portal</span>
					<img alt="information_portal text" src={information_portal} className="h-8 w-auto" />
				</a>

				<div
					className="py-1 px-4 w-20 h-8 font-light italic text-xs flex justify-center items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white shadow-md animate-bounce cursor-pointer"
					onClick={switchLanguage}
				>
					{language === "english" ? "hindi" : "english"}
				</div>
			</nav>
		</header>
	);
}
