// import Star2Img from "../../../assets/images/v1/star2.png";
import AboutCounter from "./AboutCounter";
import { useTranslation } from "react-i18next"; // Import useTranslation

function About() {
	const { t } = useTranslation();
	return (
		<div className="section Rao-section-padding">
			<div id="Rao-counter"> </div>
			<div className="container">
				<div className="Rao-section-title">
					<div className="row">
						<div className="col-lg-7">
							<h2>
								<span className="Rao-title-animation">
									{t("AboutIndex1")}
									{/* <span className="Rao-title-icon">
										<img src={Star2Img} alt="Star2Img" />
									</span> */}
								</span>{" "}
								{t("AboutIndex1.1")}
							</h2>
						</div>
						<div className="col-lg-4 offset-lg-1 d-flex align-items-center">
							<p>
								{t("AboutIndex1.2")}
							</p>
						</div>
					</div>
				</div>


			</div>
			<div className="row">
				<div className="col-lg-4" style={{ width: '100%', margin: '0' }}>
					<AboutCounter />
				</div>
			</div>
		</div>
	);
}

export default About;
