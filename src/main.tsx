import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./global.css";
import Home from "@/pages/home/index";

import { ScrollTrigger, SplitText } from "gsap/all";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger, SplitText);

const App = () => {
	return (
		<StrictMode>
			<Home />
		</StrictMode>
	);
};

createRoot(document.getElementById("root")!).render(<App />);
