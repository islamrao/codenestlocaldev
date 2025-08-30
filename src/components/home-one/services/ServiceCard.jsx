// ServiceCard.js

import { Link } from "react-router-dom";
import ArrowRightImg from "../../../assets/images/icon/arrow-right.svg";

function ServiceCard({ service: { title, description, icon, link} }) {
	return (
		<div className="Rao-iconbox-wrap">
			<div className="Rao-iconbox-icon">
				<i className={`${icon}`}></i>
			</div>
			<div className="Rao-iconbox-data">
				<h3>{title}</h3>
				<p>{description}</p>
				<Link to={link} className="Rao-icon">
					<img src={ArrowRightImg} alt="arrow right" />
				</Link>
			</div>
		</div>
	);
}

export default ServiceCard;
