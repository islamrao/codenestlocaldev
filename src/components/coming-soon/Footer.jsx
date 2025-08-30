import { Link } from "react-router-dom";
// import Logo from "../../assets/images/logo/logo-white.svg";
function Footer() {
	return (
		<footer className="Rao-footer-section bg-3">
			<div className="container">
				<div className="Rao-footer-bottom">
					<div className="row">
						<div className="col-lg-6">
							<div className="Rao-copywright three">
								<p> &copy; Copyright 2024, All Rights Reserved by CodeNest Technologies</p>
							</div>
						</div>
						<div className="col-xl-6">
							<div className="Rao-footer-menu2">
								<ul>
									<li>
										<Link to="/">Home</Link>
									</li>
									<li>
										<Link to="/">About Us</Link>
									</li>
									<li>
										<Link to="/">Services</Link>
									</li>
									<li>
										<Link to="/">Projects</Link>
									</li>
									<li>
										<Link to="/">Pages</Link>
									</li>
								</ul>
							</div>



						</div>

					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
