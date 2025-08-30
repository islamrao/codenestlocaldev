import { Link } from "react-router-dom";
function TeamCard({ team: { name, designation, img } }) {
	return (
		<div className="Rao-team-wrap2">
			<div className="Rao-team-thumb2">
				<img src={img} alt={name} />
	
			</div>
			<div className="Rao-team-data2">
				<Link to="#">
					<h4>{name}</h4>
				</Link>
				<p>{designation}</p>
			</div>
		</div>
	);
}

export default TeamCard;
