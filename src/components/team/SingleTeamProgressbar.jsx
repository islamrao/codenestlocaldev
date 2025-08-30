import ProgressBar from "@ramonak/react-progress-bar";
function SingleTeamProgressbar() {
	return (
		<>
			<div className="Rao-skillbar">
				<p className="Rao-skillbar-lable">Problem-Solving Skills:</p>

				<ProgressBar
					completed={95}
					transitionDuration="3s"
					animateOnRender={true}
					bgColor="#BFF747"
					height="10px"
				/>
			</div>
			<div className="Rao-skillbar">
				<p className="Rao-skillbar-lable">Networking Skills:</p>

				<ProgressBar
					completed={83}
					transitionDuration="3s"
					animateOnRender={true}
					bgColor="#BFF747"
					height="10px"
				/>
			</div>
			<div className="Rao-skillbar">
				<p className="Rao-skillbar-lable">Leadership Skills:</p>
				<ProgressBar
					completed={90}
					transitionDuration="3s"
					animateOnRender={true}
					bgColor="#BFF747"
					height="10px"
				/>
			</div>
		</>
	);
}

export default SingleTeamProgressbar;
