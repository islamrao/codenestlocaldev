import Single2Img from "../../assets/images/service/service-single2.png";
import FadeInRight from "../animation/FadeInRight";



function WorkingApproach() {
	const workingApprochData = [
		{
			id: crypto.randomUUID(),
			title: "Planning and Requirement Analysis",
			description:
				"Begin by understanding the client's business objectives, the target audience, and the project requirements. Identify technical and functional requirements for the web application.",
			icon: "icon-search",
		},
		{
			id: crypto.randomUUID(),
			title: "Testing and Quality Assurance",
			description:
				"Perform various types of testing, such as unit testing, integration testing, and user acceptance testing (UAT), to ensure the website's functionality, performance, and security are up to standards.",
			icon: "icon-design-tools",
		},
		{
			id: crypto.randomUUID(),
			title: "Deployment and Launch",
			description:
				"Prepare for the deployment of the web application to production servers. Monitor the application’s performance post-launch and resolve any bugs or issues that arise.",
			icon: "icon-start-up",
		},
	];
	return (
		<div className="row">
			<div className="col-lg-5 offset-lg-1 order-lg-1">
				<FadeInRight className="Rao-service-details-thumb2">
					<img src={Single2Img} alt="service" />
				</FadeInRight>
			</div>
			<div className="col-lg-6">
				<div className="Rao-default-content">
					<h2>
						<span className="Rao-title-animation">
							Our Approach
						</span>
					</h2>
					<p>
						The working approach for web development involves several critical steps to ensure that the website or web application is functional, secure, and user-friendly. Here's a typical approach to web development:
					</p>
				</div>
				<div className="Rao-our-approach">
					{workingApprochData.map((item) => (
						<div className="Rao-iconbox-wrap5" key={item.id}>
							<div className="Rao-iconbox-icon5">
								<i className={`${item.icon}`}></i>
							</div>
							<div className="Rao-iconbox-data5">
								<h3>{item.title}:</h3>
								<div className="Rao-user-interface">
									<ul>
										<li>{item.description}</li>
									</ul>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export default WorkingApproach;
