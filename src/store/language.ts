import { create } from "zustand";

const Language = {
	EN: "english",
	HI: "hindi",
} as const;

export type Language = (typeof Language)[keyof typeof Language];
const languageValues = Object.values(Language); // ["english", "hindi", ...]

interface LanguageStore {
	language: Language;
	setLanguage: (language: Language) => void;
	switchLanguage: () => void;
}

export const useLanguage = create<LanguageStore>((set, get) => ({
	language: Language.EN,
	setLanguage: (language: Language) => {
		set({ language });
	},
	switchLanguage: () => {
		const current = get().language;
		const currentIndex = languageValues.indexOf(current);
		const nextIndex = (currentIndex + 1) % languageValues.length;
		set({ language: languageValues[nextIndex] });
	},
}));
