// import Star2Img from "../../assets/images/v1/star2.png";
import QuestionImg from "../../assets/images/icon/question.svg";
import { useTranslation } from "react-i18next"; // Import useTranslation


function TwoColumnFaq() {
	const { t } = useTranslation();
	const faqData = {
		faq1: [
			{
				id: crypto.randomUUID(),
				title: t("faq.servicesTitle"),
				text: t("faq.servicesText"),
			},
			{
				id: crypto.randomUUID(),
				title: t("faq.processTitle"),
				text: t("faq.processText"),
			},
			{
				id: crypto.randomUUID(),
				title: t("faq.costTitle"),
				text: t("faq.costText"),
			},
		],
		faq2: [
			{
				id: crypto.randomUUID(),
				title: t("faq.samplesTitle"),
				text: t("faq.samplesText"),
			},
			{
				id: crypto.randomUUID(),
				title: t("faq.feedbackTitle"),
				text: t("faq.feedbackText"),
			},
			{
				id: crypto.randomUUID(),
				title: t("faq.technologiesTitle"),
				text: t("faq.technologiesText"),
			},
			{
				id: crypto.randomUUID(),
				title: t("faq.supportTitle"),
				text: t("faq.supportText"),
			},
		],
	};
	return (
		<div className="section Rao-section-padding">
			<div className="container">
				<div className="Rao-section-title center">
					<h2>
						{t("faq.sectionTitlePart1")}
						<span className="Rao-title-animation">
							{t("faq.sectionTitlePart2")}
							{/* <span className="Rao-title-icon">
								<img src={Star2Img} alt="Star" />
							</span> */}
						</span>
					</h2>
				</div>
				<div className="row">
					<div className="col-lg-6">
						<div className="Rao-accordion-normal-wrap responsive-margin">
							{faqData.faq1.map((faq) => (
								<div key={faq.id} className="Rao-accordion-normal-item">
									<div className="Rao-accordion-normal-icon">
										<img src={QuestionImg} alt="QuestionImg" />
									</div>
									<div className="Rao-accordion-normal-data">
										<h3>{faq.title}</h3>
										<p>{faq.text}</p>
									</div>
								</div>
							))}
						</div>
					</div>
					<div className="col-lg-6">
						<div className="Rao-accordion-normal-wrap">
							{faqData.faq2.map((faq) => (
								<div key={faq.id} className="Rao-accordion-normal-item">
									<div className="Rao-accordion-normal-icon">
										<img src={QuestionImg} alt="QuestionImg" />
									</div>
									<div className="Rao-accordion-normal-data">
										<h3>{faq.title}</h3>
										<p>{faq.text}</p>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default TwoColumnFaq;
