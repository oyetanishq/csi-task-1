import type { Content } from "@/pages/home/part";
import mask_man_image from "/mask_man.jpg";
import know_your_rights_image from "/kyr.jpg";
import planet_image from "/planet.jpg";
import news_paper from "/news-paper.jpg";

export const ucil: Content = {
	image: mask_man_image,
	gradient: "bg-gradient-to-r from-red-200 to-indigo-400",
	data: {
		english: {
			title: "Uranium Corporation of India Limited",
			description: `Uranium Corporation of India Limited, a Public Sector Enterprise under the Department of Atomic Energy, Government of India. Established in 1967, UCIL is pivotal in India's nuclear power program, being responsible for mining and processing uranium ore required for the country's Pressurised Heavy Water Reactors.`,
			context: `UCIL's activities have had a significant socio-economic impact, particularly in the regions surrounding its mines, by generating employment, improving infrastructure, and contributing to local development. The company employs thousands of people, many from tribal communities, and has invested in community welfare initiatives such as housing, water supply, and education. UCIL follows stringent environmental and safety norms, with regular monitoring to ensure minimal impact on the surrounding environment and public health.`,
		},
		hindi: {
			title: "यूरेनियम कॉर्पोरेशन ऑफ इंडिया लिमिटेड",
			description:
				"यूरेनियम कॉर्पोरेशन ऑफ इंडिया लिमिटेड, भारत सरकार के परमाणु ऊर्जा विभाग के तहत एक सार्वजनिक क्षेत्र का उद्यम है। 1967 में स्थापित, यूसीआईएल भारत के परमाणु ऊर्जा कार्यक्रम में महत्वपूर्ण भूमिका निभाता है, जो देश के दबावयुक्त भारी जल रिएक्टरों के लिए आवश्यक यूरेनियम अयस्क के खनन और प्रसंस्करण के लिए जिम्मेदार है।",
			context:
				"यूसीआईएल की गतिविधियों ने रोजगार सृजन, बुनियादी ढांचे में सुधार और स्थानीय विकास में योगदान देकर, विशेष रूप से इसकी खदानों के आस-पास के क्षेत्रों में महत्वपूर्ण सामाजिक-आर्थिक प्रभाव डाला है। कंपनी हजारों लोगों को रोजगार देती है, जिनमें से कई आदिवासी समुदायों से हैं, और इसने आवास, जल आपूर्ति और शिक्षा जैसी सामुदायिक कल्याण पहलों में निवेश किया है। यूसीआईएल आस-पास के पर्यावरण और सार्वजनिक स्वास्थ्य पर न्यूनतम प्रभाव सुनिश्चित करने के लिए नियमित निगरानी के साथ कड़े पर्यावरण और सुरक्षा मानदंडों का पालन करता है।",
		},
	},
};

export const know_your_rights: Content = {
	image: know_your_rights_image,
	gradient: "bg-gradient-to-r from-red-200 to-indigo-400",
	data: {
		english: {
			title: "Know your rights",
			description:
				"Knowing your rights is essential for ensuring fair treatment and dignity at the workplace. In India, employees are entitled to key rights such as fair wages, safe working conditions, protection against discrimination, and social security benefits. These rights are protected by the Constitution and various labour laws, including the Minimum Wages Act and the Occupational Safety, Health, and Working Conditions Code.",
			context:
				"You have the right to safe and clean living conditions, You can request information under the Right to Information (RTI) Act, UCIL is committed to community engagement - attend public hearings, Health screenings and safety audits are conducted regularly.",
		},
		hindi: {
			title: "अपने अधिकारों को जानना",
			description:
				"कार्यस्थल पर उचित व्यवहार और सम्मान सुनिश्चित करने के लिए अपने अधिकारों को जानना आवश्यक है। भारत में, कर्मचारियों को उचित वेतन, सुरक्षित कार्य परिस्थितियाँ, भेदभाव के विरुद्ध सुरक्षा और सामाजिक सुरक्षा लाभ जैसे प्रमुख अधिकार प्राप्त हैं। ये अधिकार संविधान और विभिन्न श्रम कानूनों द्वारा संरक्षित हैं, जिनमें न्यूनतम मजदूरी अधिनियम और व्यावसायिक सुरक्षा, स्वास्थ्य और कार्य परिस्थितियाँ संहिता शामिल हैं।",
			context:
				"आपको सुरक्षित और स्वच्छ रहने की स्थिति का अधिकार है। आप सूचना का अधिकार (RTI) अधिनियम के तहत जानकारी मांग सकते हैं। यूसीआईएल समुदाय की भागीदारी के लिए प्रतिबद्ध है — सार्वजनिक सुनवाई में भाग लें। नियमित रूप से स्वास्थ्य परीक्षण और सुरक्षा निरीक्षण किए जाते हैं।",
		},
	},
};

export const environmental_impact: Content = {
	image: planet_image,
	gradient: "bg-gradient-to-r from-red-200 to-teal-600",
	data: {
		english: {
			title: "Environmental Impact",
			description:
				"Environmental impact refers to the effect that human activities, such as industrial operations or mining, have on the natural surroundings. Activities like uranium mining by UCIL can lead to the release of waste and effluents into air, water, and soil, potentially causing pollution and health risks for nearby communities. Environmental monitoring and management are crucial to minimize these impacts.",
			context:
				"UCIL employs several measures to manage environmental impact, including engineered tailings ponds, effluent treatment, and regular environmental surveillance to monitor radiation and water quality. While official reports often state that impacts are within regulatory limits, concerns remain among local residents about groundwater contamination and ecological damage, highlighting the need for strict enforcement and transparency.",
		},
		hindi: {
			title: "पर्यावरणीय प्रभाव",
			description:
				"पर्यावरणीय प्रभाव से तात्पर्य मानवीय गतिविधियों, जैसे औद्योगिक संचालन या खनन, से प्राकृतिक परिवेश पर पड़ने वाले प्रभाव से है। यूसीआईएल द्वारा यूरेनियम खनन जैसी गतिविधियों से अपशिष्ट और अपशिष्ट हवा, पानी और मिट्टी में मिल सकते हैं, जिससे संभावित रूप से प्रदूषण और आस-पास के समुदायों के लिए स्वास्थ्य जोखिम पैदा हो सकता है। इन प्रभावों को कम करने के लिए पर्यावरण निगरानी और प्रबंधन महत्वपूर्ण है",
			context:
				"यूसीआईएल पर्यावरणीय प्रभाव को प्रबंधित करने के लिए कई उपाय अपनाता है, जिसमें इंजीनियर्ड टेलिंग तालाब, अपशिष्ट जल उपचार और विकिरण और जल गुणवत्ता की निगरानी के लिए नियमित पर्यावरणीय निगरानी शामिल है। जबकि आधिकारिक रिपोर्ट अक्सर बताती है कि प्रभाव विनियामक सीमाओं के भीतर हैं, स्थानीय निवासियों के बीच भूजल संदूषण और पारिस्थितिक क्षति के बारे में चिंता बनी हुई है, जो सख्त प्रवर्तन और पारदर्शिता की आवश्यकता पर प्रकाश डालती है",
		},
	},
};

export const news: Content = {
	image: news_paper,
	gradient: "bg-gradient-to-r from-red-200 to-teal-600",
	data: {
		english: {
			title: "Recent News",
			description:
				"June 2025: UCIL hosted a community health camp in Jaduguda.\nMay 2025: New environmental monitoring stations installed near mining zones.\nApril 2025: UCIL wins safety excellence award from AERB.",
			context: "",
		},
		hindi: {
			title: "पर्यावरणीय प्रभाव",
			description:
				"जून 2025: यूसीआईएल ने जादूगुड़ा में एक स्वास्थ्य शिविर का आयोजन किया।\nमई 2025: खनन क्षेत्रों के पास नए पर्यावरण निगरानी स्टेशन लगाए गए।\nअप्रैल 2025: यूसीआईएल को AERB से सुरक्षा उत्कृष्टता पुरस्कार मिला।",
			context: "",
		},
	},
};

export const data = [ucil, environmental_impact, know_your_rights, news];
