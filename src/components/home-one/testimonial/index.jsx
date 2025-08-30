import Thumb1Img from "../../../assets/images/v1/t_thumb1.png";
import Thumb2Img from "../../../assets/images/v1/t_thumb2.png";
import Thumb3Img from "../../../assets/images/v1/t_thumb3.png";
import TestimonialCard from "./TestimonialCard";
import { useTranslation } from "react-i18next"; // Import useTranslation


function Testimonials() {
	const { t } = useTranslation();
	const testimonialsData = [
		{
			id: crypto.randomUUID(),
			rating: 5,
			content: t("testimonials.smithContent"), // Translated content
			author: t("testimonials.smithAuthor"), // Translated author
			designation: t("testimonials.smithDesignation"), // Translated designation
			img: Thumb1Img,
		},
		{
			id: crypto.randomUUID(),
			rating: 5,
			content: t("testimonials.williumContent"),
			author: t("testimonials.williumAuthor"),
			designation: t("testimonials.williumDesignation"),
			img: Thumb2Img,
		},
		{
			id: crypto.randomUUID(),
			rating: 5,
			content: t("testimonials.adrewContent"),
			author: t("testimonials.adrewAuthor"),
			designation: t("testimonials.adrewDesignation"),
			img: Thumb3Img,
		}
	];
	// return (
	// 	<div className="bg-3 Rao-section-padding extra-side-margin">
	// 		<div className="container">
	// 			<div className="row">
	// 				<div className="col-lg-7">
	// 					<div className="Rao-default-content clash-grotesk Rao-sticky">
	// 						<h2>{t("testimonials.sectionTitle")}</h2>
	// 						<p>
	// 						{t("testimonials.sectionDescription")} 
	// 						</p>
	// 					</div>
	// 				</div>
	// 				<div className="col-lg-5">
	// 					<div className="Rao-testimonial-column">
	// 						{testimonialsData.map((testimonial) => (
	// 							<TestimonialCard key={testimonial.id} testimonial={testimonial} />
	// 						))}
	// 					</div>
	// 				</div>
	// 			</div>
	// 		</div>
	// 	</div>
	// );
}

export default Testimonials;
