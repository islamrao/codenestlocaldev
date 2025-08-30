import Star2Img from "../../assets/images/v1/star2.png";
import FadeInUp from "../animation/FadeInUp";
import { useTranslation } from "react-i18next"; // Import useTranslation


function FaqAccordion() {
	const { t } = useTranslation();
	return (
		<div className="section Rao-section-padding3">
			<div className="container">
				<div className="Rao-section-title center">
					<h2>
						<span className="Rao-title-animation">
							{t("faqAccordion.titlePart1")}
							<span className="Rao-title-icon">
								<img src={Star2Img} alt="Star" />
							</span>
						</span>
						{t("faqAccordion.titlePart2")}
					</h2>
				</div>

				<FadeInUp className="accordion Rao-accordion-wrap" id="Rao-accordion">
					<div className="accordion-item">
						<h3 className="accordion-header">
							<button
								className="accordion-button"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#collapseOne"
							>
								{t("faqAccordion.servicesTitle")}
							</button>
						</h3>
						<div
							id="collapseOne"
							className="accordion-collapse collapse show"
							data-bs-parent="#Rao-accordion"
						>
							<div className="accordion-body">
								{t("faqAccordion.servicesText")}
							</div>
						</div>
					</div>
					<div className="accordion-item">
						<h3 className="accordion-header" id="headingOne">
							<button
								className="accordion-button"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#collapseTwo"
							>
								{t("faqAccordion.industriesTitle")}
							</button>
						</h3>
						<div id="collapseTwo" className="accordion-collapse collapse" data-bs-parent="#Rao-accordion">
							<div className="accordion-body">
								{t("faqAccordion.industriesText")}
							</div>
						</div>
					</div>
					<div className="accordion-item">
						<h3 className="accordion-header">
							<button
								className="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#collapseThree"
							>
								{t("faqAccordion.examplesTitle")}
							</button>
						</h3>
						<div
							id="collapseThree"
							className="accordion-collapse collapse"
							data-bs-parent="#Rao-accordion"
						>
							<div className="accordion-body">
								{t("faqAccordion.examplesText")}
							</div>
						</div>
					</div>
					<div className="accordion-item">
						<h3 className="accordion-header">
							<button
								className="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#collapseFour"
							>
								{t("faqAccordion.processTitle")}
							</button>
						</h3>
						<div
							id="collapseFour"
							className="accordion-collapse collapse"
							data-bs-parent="#Rao-accordion"
						>
							<div className="accordion-body">
								{t("faqAccordion.processText")}
							</div>
						</div>
					</div>
					<div className="accordion-item">
						<h3 className="accordion-header">
							<button
								className="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#collapseFive"
							>
								{t("faqAccordion.revisionsTitle")}
							</button>
						</h3>
						<div
							id="collapseFive"
							className="accordion-collapse collapse"
							data-bs-parent="#Rao-accordion"
						>
							<div className="accordion-body">
								{t("faqAccordion.revisionsText")}
							</div>
						</div>
					</div>
					<div className="accordion-item">
						<h3 className="accordion-header">
							<button
								className="accordion-button collapsed"
								type="button"
								data-bs-toggle="collapse"
								data-bs-target="#collapseSix"
							>
								{t("faqAccordion.supportTitle")}
							</button>
						</h3>
						<div id="collapseSix" className="accordion-collapse collapse" data-bs-parent="#Rao-accordion">
							<div className="accordion-body">
								{t("faqAccordion.supportText")}
							</div>
						</div>
					</div>
				</FadeInUp>
			</div>
		</div>
	);
}

export default FaqAccordion;
