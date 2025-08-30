import Call2Img from "../../assets/images/icon/call2.svg";
import EmailImg from "../../assets/images/icon/email.svg";
import MapImg from "../../assets/images/icon/map.svg";
// import Star2Img from "../../assets/images/v1/star2.png";
import { FadeInStaggerTwo, FadeInStaggerTwoChildren } from "../animation/FadeInStaggerTwo";
import { useTranslation } from "react-i18next"; // Import useTranslation

function ContactInfo() {
	const { t } = useTranslation();
	return (
		<div className="Rao-contact-info-section">
			<div className="container">
				<div className="Rao-contact-info-title">
					<h2>
						<span className="Rao-title-animation">
							{t("contactInfo.contactTitle")}
							{/* <span className="Rao-title-icon">
								<img src={Star2Img} alt="Star" />
							</span> */}
						</span>
					</h2>
				</div>
				<FadeInStaggerTwo className="row">
					<FadeInStaggerTwoChildren className="col-xl-4 col-md-6" >
						<div className="Rao-contact-info-box" >
							<div className="Rao-contact-info-icon">
								<img src={Call2Img} alt="Call Img" />
							</div>
							<div className="Rao-contact-info-data">
								<span>{t("contactInfo.callUs")}</span>
								<p>+92-33-3389-7007</p>
							</div>
						</div>
					</FadeInStaggerTwoChildren>
					<FadeInStaggerTwoChildren className="col-xl-4 col-md-6">
						<div className="Rao-contact-info-box" >
							<div className="Rao-contact-info-icon">
								<img src={EmailImg} alt="Email" />
							</div>
							<div className="Rao-contact-info-data">
								<span>{t("contactInfo.emailUs")}</span>
								<p>Hello@codenesttech.com</p>
							</div>
						</div>
					</FadeInStaggerTwoChildren>
					<FadeInStaggerTwoChildren className="col-xl-4 col-md-6">
						<div className="Rao-contact-info-box" >
							<div className="Rao-contact-info-icon">
								<img src={MapImg} alt="Map" />
							</div>
							<div className="Rao-contact-info-data">
								<span>{t("contactInfo.officeAddress")}</span>
								<p>R-53 Karachi, PK.</p>
							</div>
						</div>
					</FadeInStaggerTwoChildren>
				</FadeInStaggerTwo>
			</div>
		</div>
	);
}

export default ContactInfo;
