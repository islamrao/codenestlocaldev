import { Link } from "react-router-dom";
import Team5Img from "../../../assets/images/team/team5.png";
import Team6Img from "../../../assets/images/team/team6.png";
import Team7Img from "../../../assets/images/team/team7.png";
import StarShapeHalfImg from "../../../assets/images/v3/star-shape-half2.png";
import FadeInStagger from "../../animation/FadeInStagger";
import TeamCard from "./TeamCard";
import { useTranslation } from "react-i18next"; // Import useTranslation



function Teams() {
	const { t } = useTranslation();
	const teamsData = [
		{
			id: crypto.randomUUID(),
			name: t("teams.farmanName"), // Translated name
			designation: t("teams.farmanDesignation"), // Translated designation
			img: Team5Img,
		},
		{
			id: crypto.randomUUID(),
			name: t("teams.raoName"),
			designation: t("teams.raoDesignation"),
			img: Team6Img,
		},
		{
			id: crypto.randomUUID(),
			name: t("teams.ehtishamName"),
			designation: t("teams.ehtishamDesignation"),
			img: Team7Img,
		},

	];
	return (
		<div className="section Rao-section-padding3 position-relative">
			<div className="container">
				<div className="Rao-section-title familjen-grotesk">
					<div className="row">
						{/* <div className="col-lg-6"> */}
							<h2>{t("teams.sectionTitle")}</h2>
						{/* </div> */}
						
					</div>
				</div>
				<div className="row">
					{teamsData.map((team, index) => (
						<FadeInStagger index={index} className="col-xl-4 col-md-6" key={team.id}>
							<TeamCard team={team} />
						</FadeInStagger>
					))}
				</div>
				<div className="Rao-section-title familjen-grotesk">
					<div className="row">
						
						<div className="Rao-title-btn">
							<Link className="Rao-default-btn pill yellow-btn" to="/">
								<span className="Rao-label-up">{t("teams.meetOurTeam")}</span>
								<span className="Rao-label-up">{t("teams.meetOurTeam")}</span>
							</Link>
						</div>
					</div>
				</div>
			</div>
			<div className="Rao-star-shape-half ">
				<img src={StarShapeHalfImg} alt="StarShapeHalfImg" />
			</div>
		</div>
	);
}

export default Teams;
