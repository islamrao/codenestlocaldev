// Services.js
// import { t } from "i18next";
import { Link } from "react-router-dom";

import React from "react";
import FadeInStagger from "../../animation/FadeInStagger";
import ServiceCard from "./ServiceCard";
import { useTranslation } from "react-i18next"; // Import useTranslation


function Services({ services }) {
	const { t } = useTranslation();
	// const services = [
	// 	{
	// 		id: 1,
	// 		title: t("services.webDevelopmentTitle"),
	// 		description: t("services.webDevelopmentDescription"),
	// 		icon: "fas fa-code",
	// 		// link: "/" // Link to a specific page
	// 	},
	// 	{
	// 		id: 2,
	// 		title: t("services.graphicDesignTitle"),
	// 		description: t("services.graphicDesignDescription"),
	// 		icon: "fas fa-paint-brush",
	// 		// link: "/"
	// 	},
	// 	{
	// 		id: 3,
	// 		title: t("services.seoOptimizationTitle"),
	// 		description: t("services.seoOptimizationDescription"),
	// 		icon: "fas fa-search",
	// 		// link: "/"
	// 	},
	// 	{
	// 		id: 4,
	// 		title: t("services.digitalMarketingTitle"),
	// 		description: t("services.digitalMarketingDescription"),
	// 		icon: "fas fa-bullhorn",
	// 		// link: "/"
	// 	},
	// ];

	return (
		<div className="section Rao-section-padding4" style={{backgroundColor:'#fefcfb'}} >
			<div className="container">
				<div className="Rao-section-title center">
					<h3 style={{ color: '#333', fontFamily: "'Roboto', sans-serif" }}>
						{t("services.sectionTitle")}
						<span className="Rao-title-animation">
							{t("services.sectionSubtitle")}
							{/* <span className="Rao-title-icon" style={{ width: '40px', height: '40px' }}>
								<img src={Star2Img} alt="Star Icon" />
							</span> */}
						</span>
					</h3>
				</div>
				<div className="Rao-service-wrap" style={{ color: '#333', fontFamily: "'Roboto', sans-serif" }}>
					<div className="row">
						{services.map((item, index) => (
							<FadeInStagger key={item.id} index={index} className="col-lg-6">
								<ServiceCard service={item} />
							</FadeInStagger>
						))}
					</div>
					<div className="Rao-section-title familjen-grotesk">
					<div className="row">
						
						<div className="Rao-title-btn">
							<button className="Rao-default-btn pill yellow-btn" >
								<span className="Rao-label-up">{t("services.ExploreOurServices")}</span>
								<span className="Rao-label-up">{t("services.ExploreOurServices")}</span>
							</button>
						</div>
					</div>
				</div>
				</div>
			</div>
		</div>
	);
}

export default Services;