// import Star2Img from "../../../assets/images/v1/star2.png";
import { useTranslation } from "react-i18next"; // Import useTranslation

function Content() {
	const { t } = useTranslation();
	return (
		<div className="Rao-default-content">
			<h2>
				<span className="Rao-title-animation">
					{t("content.qualityTitle")}
					{/* <span className="Rao-title-icon">
						<img src={Star2Img} alt="Star2Img" />
					</span> */}
				</span>{" "}
				{t("content.processesTitle")}
			</h2>
			<p>
				{t("content.communicationText")}
			</p>
			<p>
				{t("content.noteText")}
			</p>
		</div>
	);
}

export default Content;
