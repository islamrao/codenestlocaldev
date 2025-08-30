import SingleImg from "../../assets/images/service/service-single.png";
import FadeInUp from "../animation/FadeInUp";
import WorkingApproach from "./WorkingApproachWebDev";
function WebDevelopment() {
	return (
		<div className="section Rao-section-padding2 pb-0">
			<div className="container">
				<div className="Rao-service-details-wrap">
					<FadeInUp className="Rao-service-details-thumb">
						<img src={SingleImg} alt="Single img" />
					</FadeInUp>
					<div className="row">
						<div className="col-lg-8">
							<div className="Rao-default-content">
								<h2>
									<span className="Rao-title-animation">
										Web Development for Modern Solutions

									</span>
									Building Scalable and Responsive Websites
								</h2>
								<p>
									Web development is the process of designing, building, and maintaining websites and web applications. It involves a combination of front-end and back-end development to ensure a seamless user experience, functionality, and scalability.
								</p>
								<p>
									Web development can be divided into three main areas: Front-End, Back-End, and Full-Stack Development. Here’s an overview of each:
								</p>
							</div>
						</div>
					</div>
					<div className="row">
						<div className="col-lg-6">
							<div className="Rao-user-interface">
								<h3>1/ Front-End Development:</h3>
								<ul>
									<li>
										Front-end development focuses on creating the part of a website or application that users directly interact with. This includes designing and building the layout, navigation, and interactive elements that provide a rich user experience.
									</li>
									<li>
										Tools like HTML, CSS, and JavaScript are fundamental to front-end development. Frameworks like React, Angular, and Vue.js help streamline the development process, enabling developers to create fast, interactive, and responsive user interfaces.
									</li>
									<li>
										Responsive design is crucial in front-end development to ensure websites are accessible on all devices, from desktops to smartphones.
									</li>
								</ul>
							</div>
						</div>
						<div className="col-lg-6">
							<div className="Rao-user-interface">
								<h3>2/ Back-End Development:</h3>
								<ul>
									<li>
										Back-end development focuses on the server-side of a web application, which is responsible for handling database interactions, server logic, and API integration.
									</li>
									<li>
										Back-end technologies like Node.js, Django, and Ruby on Rails allow developers to create scalable server-side applications and APIs that process user requests and data.
									</li>
									<li>
										Databases such as MySQL, PostgreSQL, and MongoDB store data and facilitate the retrieval of dynamic content on websites or applications.
									</li>
								</ul>
							</div>
						</div>
					</div>
					<div className="Rao-faq-wrap">
						<WorkingApproach />
					</div>
				</div>
			</div>
		</div>
	);
}

export default WebDevelopment;
