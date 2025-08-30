// import Star2Img from "../../../assets/images/v1/star2.png";
// import Project1Img from "../../../assets/images/v1/project1.png";
// import Project2Img from "../../../assets/images/v1/project2.png";
// import Project3Img from "../../../assets/images/v1/project3.png";
// import Project4Img from "../../../assets/images/v1/project4.png";
// import ProjectCard from "./ProjectCard";
// import { Swiper, SwiperSlide } from "swiper/react";
// import { Pagination, Mousewheel } from "swiper/modules";
import { useTranslation } from "react-i18next"; // Import useTranslation



function Projects() {
	const { t } = useTranslation();
	// const projectsData = [
// 	{
// 		id: crypto.randomUUID(),
// 		title: t("projects.productDesignTitle"), // Translated title
// 		description: t("projects.productDesignDescription"), // Translated description
// 		img: Project1Img,
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: t("projects.logoBrandingTitle"),
// 		description: t("projects.logoBrandingDescription"),
// 		img: Project2Img,
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: t("projects.appUIDesignTitle"),
// 		description: t("projects.appUIDesignDescription"),
// 		img: Project3Img,
// 	},
// 	{
// 		id: crypto.randomUUID(),
// 		title: t("projects.packagingDesignTitle"),
// 		description: t("projects.packagingDesignDescription"),
// 		img: Project4Img,
// 	}
// ];

// const swiperSettings = {
// 	spaceBetween: 24,
// 	direction: "horizontal",
// 	pagination: {
// 		clickable: true,
// 	},
// 	modules: [Pagination, Mousewheel],
// 	mousewheel: true,
// 	breakpoints: {
// 		640: {
// 			slidesPerView: 1,
// 		},
// 		900: {
// 			slidesPerView: 2,
// 		},
// 		1600: {
// 			slidesPerView: 3.5,
// 		},
// 	},
// };

	// return (
	// 	<div className="section dark-bg Rao-section-padding">
	// 		<div className="container">
	// 			<div className="Rao-section-title center"  style={{backgroundColor:'#fefcfb'}}>
	// 				<h2>
	// 					{t("projects.sectionTitlePart1")}
	// 					<span className="Rao-title-animation">
	// 						{t("projects.sectionTitlePart2")}
	// 						<span className="Rao-title-icon">
	// 							<img src={Star2Img} alt="Star Icon" />
	// 						</span>
	// 					</span>
	// 				</h2>
	// 			</div>
	// 		</div>
	// 		<div className="swiper Rao-project-slider">
	// 			<Swiper {...swiperSettings}>
	// 				{projectsData.map((project) => (
	// 					<SwiperSlide key={project.id}>
	// 						<ProjectCard project={project} />
	// 					</SwiperSlide>
	// 				))}
	// 			</Swiper>
	// 		</div>
	// 	</div>
	// );
}

export default Projects;
