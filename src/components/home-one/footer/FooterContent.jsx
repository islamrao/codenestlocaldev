import { useTranslation } from "react-i18next"; // Import useTranslation
import Shape1Img from "../../../assets/images/v1/shape1.png";
// import Star2Img from "../../../assets/images/v1/star2.png";
function FooterContent() {
	const { t } = useTranslation();
	return (
		<div className="Rao-default-content Dark position-relative">
			<h2>
				<span className="Rao-title-animation">
				{t("FooterContent1")}
					{/* <span className="Rao-title-icon">
						<img src={Star2Img} alt="Star2Img" />
					</span> */}
				</span>
				<br />
				{t("FooterContent1.1")}
			</h2>
			<p>
			{t("FooterContent1.2")}			</p>
			<div className="Rao-info-wrap">
				<div className="Rao-info ">
					<ul>
						<li style={{ fontWeight: "bold", color: "#000", fontSize: "1.2em" }} >{t("FooterContent2")}</li>
						<li>
							<a href="tel:(123) 456-7890" style={{ color: "#000" }}>+92-333-389-7007</a>
						</li>
					</ul>
				</div>
				<div className="Rao-info">
					<ul>
						<li style={{ fontWeight: "bold", color: "#000", fontSize: "1.2em" }}>{t("FooterContent3")}</li>
						<li >
							<a href="mailto:hello@codenesttech.com" style={{ color: "#000" }}>hello@codenesttech.com </a>
						</li>
					</ul>
				</div>
			</div>
			<div className="Rao-social-icon social-large">
				<ul>
					<li>
						<a href="https://x.com/Codenestech" target="_blank">
							<i className="icon-twitter"></i>
						</a>
					</li>
					<li>
						<a href="https://www.facebook.com/npm" target="_blank">
							<i className="icon-facebook"></i>
						</a>
					</li>
					<li>
						<a href="https://www.instagram.com/Codenestech/" target="_blank">
							<i className="icon-instagram"></i>
						</a>
					</li>
					<li>
						<a href="https://www.linkedin.com/company/codenesttech" target="_blank">
							<i className="icon-linkedin"></i>
						</a>
					</li>
				</ul>
			</div>
			<div className="Rao-hero-shape Rao-footer-shape">
				<img src={Shape1Img} alt="Shape1Img" />
			</div>
		</div>
	);
}

export default FooterContent;
