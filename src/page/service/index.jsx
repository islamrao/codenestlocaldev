import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; 
import BreadCrumb from "../../components/common/Breadcrumb";
import TwoColumnFaq from "../../components/contact/TwoColumnFaq";
import AutoSlider from "../../components/home-one/auto-slider";
import Services from "../../components/home-one/services"; // Import Services component
import WhyChooseUs from "../../components/home-one/why-choose-us";


// const services = [
// 	{
// 		id: crypto.randomUUID(),
// 		title: "UI/UX Design",
// 		description:
// 			"Focusing on user interface (UI) and user experience (UX) design enhance the usability and accessibility of digital products & app.",
// 		icon: "icon-design-tools",
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: "Graphic Design",
// 		description:
// 			"Creating visual elements such as logos, branding materials, page layout techniques, brochures, & other marketing collateral.",
// 		icon: "icon-branding",
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: "Web Design",
// 		description:
// 			"Designing and developing websites to ensure they are visually appealing, user-friendly, and functional.",
// 		icon: "icon-web",
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: "Motion Graphics",
// 		description:
// 			"Creating animated graphics and videos for marketing and entertainment purposes to help promote products or services.",
// 		icon: "icon-design-thinking",
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: "Packaging Design",
// 		description:
// 			"Creating packaging solutions for products that not only protect them but also attract customers on store shelves.",
// 		icon: "icon-layers",
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: "Logo and Branding",
// 		description:
// 			"Developing logos and branding that represent a business's identity and values effectively in the market.",
// 		icon: "icon-rating-stars-1",
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: "Illustration",
// 		description:
// 			"Producing custom illustrations for editorial content, books, websites, marketing materials, magazines, and more.",
// 		icon: "icon-chef",
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: "Product Design",
// 		description:
// 			"Developing the look and feel of physical products, considering ergonomics, aesthetics, and functionality.",
// 		icon: "icon-target-1",
// 	},
// ];

function ServicePage() {
	const { t } = useTranslation(); 
	const services = [
		{
		  id: crypto.randomUUID(),
		  title: t("services.uiUxDesignTitle"), // Translate title
		  description: t("services.uiUxDesignDescription"), // Translate description
		  icon: "icon-design-tools",
		  link:"/service/UI-UX"
		},
		{
		  id: crypto.randomUUID(),
		  title: t("services.graphicDesignTitle"),
		  description: t("services.graphicDesignDescription"),
		  icon: "icon-branding",
		  link:"/service"
		},
		{
		  id: crypto.randomUUID(),
		  title: t("services.webDesignTitle"),
		  description: t("services.webDesignDescription"),
		  icon: "icon-web",
		  link:"/service"
		},
		{
		  id: crypto.randomUUID(),
		  title: t("services.motionGraphicsTitle"),
		  description: t("services.motionGraphicsDescription"),
		  icon: "icon-design-thinking",
		  link:"/service"
		},
		{
		  id: crypto.randomUUID(),
		  title: t("services.packagingDesignTitle"),
		  description: t("services.packagingDesignDescription"),
		  icon: "icon-layers",
		  link:"/service"
		},
		{
		  id: crypto.randomUUID(),
		  title: t("services.logoBrandingTitle"),
		  description: t("services.logoBrandingDescription"),
		  icon: "icon-rating-stars-1",
		  link:"/service"
		},
		{
		  id: crypto.randomUUID(),
		  title: t("services.illustrationTitle"),
		  description: t("services.illustrationDescription"),
		  icon: "icon-chef",
		  link:"/service"
		},
		{
		  id: crypto.randomUUID(),
		  title: t("services.productDesignTitle"),
		  description: t("services.productDesignDescription"),
		  icon: "icon-target-1",
		  link:"/service"
		},
	  ];

	return (
		<>
			<BreadCrumb title="Service" />
			<Services services={services} />
			<AutoSlider />
			<WhyChooseUs />
			<TwoColumnFaq />
		</>
	);
}

export default ServicePage;
