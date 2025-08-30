import About from "../../components/home-one/about";
import AutoSlider from "../../components/home-one/auto-slider";
import Hero from "../../components/home-one/hero";
import Projects from "../../components/home-one/projects";
import Services from "../../components/home-one/services";
import Teams from "../../components/home-one/teams";
import Testimonial from "../../components/home-one/testimonial";
import WhyChooseUs from "../../components/home-one/why-choose-us";

// Teams images
import Team1Img from "../../assets/images/team/team1.png";
import Team2Img from "../../assets/images/team/team2.png";
import Team3Img from "../../assets/images/team/team3.png";
import Team4Img from "../../assets/images/team/team4.png";
import { useTranslation } from "react-i18next"; // Import useTranslation



const teamsData = [
	{
		id: crypto.randomUUID(),
		name: "Farman Rao",
		designation: "Developer",
		img: Team1Img,
	},
	{
		id: crypto.randomUUID(),
		name: "Rao",
		designation: "Developer",
		img: Team2Img,
	},
	{
		id: crypto.randomUUID(),
		name: "Ehtisham ",
		designation: "Developer",
		img: Team3Img,
	},
	{
		id: crypto.randomUUID(),
		name: "Musaib",
		designation: "Developer",
		img: Team4Img,
	},
];

function HomeOne() {
	const { t } = useTranslation();
	const servicesData = [
		{
			id: crypto.randomUUID(),
			title: t("services.webDevelopmentTitle"),
			description: t("services.webDevelopmentDescription"),
			// icon: "icon-design-tools",
			icon: "icon-web",
			link:"/service/WebDevelopment"
		},
		{
			id: crypto.randomUUID(),
			title:"iOS/Android Development",
			description: "Seamless, high-performance mobile solutions.",
			icon:  "fas fa-mobile-alt",
			link:"/"
		},
		// {
		// 	id: crypto.randomUUID(),
		// 	title: t("services.digitalMarketingTitle"),
		// 	description: t("services.digitalMarketingDescription"),
		// 	icon: "fas fa-bullhorn",
		// },
		{
			id: crypto.randomUUID(),
			title: t("services.graphicDesignTitle"),
			description: t("services.graphicDesignDescription"),
			icon: "icon-branding",
			link: "/" 
		},
		{
			id: crypto.randomUUID(),
			title: t("services.seoOptimizationTitle"),
			description: t("services.seoOptimizationDescription"),
			icon: "icon-seo",
			link:"/"
		},
		
	];


	return (
		<>
			<Hero />
			<Services services={servicesData} />
			<About />
			<Projects />
			<WhyChooseUs />
			<Testimonial />
			<AutoSlider />
			<Teams teams={teamsData} />
		</>
	);
}

export default HomeOne;
