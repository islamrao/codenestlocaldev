import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next"; // Import useTranslation

function FooterBottom() {
	const { t } = useTranslation();
	return (
		<footer className="Rao-footer-section">
			<div className="container">
				<div className="Rao-footer-top">
					<div className="row">
						<div className="col-xl-6">
							<div className="Rao-copywright three">
								<p> &copy; 2024 CodeNest Tech. All Rights Reserved.</p>
							</div>
						</div>
						<div className="col-xl-6">
							<div className="Rao-footer-menu2">
								<ul>
									<li>
										<Link to="/">{t("home")}</Link>
									</li>
									<li>
										<Link to="/">{t("About")}</Link>
									</li>
									<li>
										<Link to="/">{t("Services")}</Link>
									</li>
									<li>
										<Link to="/">{t("Projects")}</Link>
									</li>
								</ul>
							</div>
						</div>
					</div>
					{/* <Link to="/">
						<img src={LogoLargImg} alt="Logo" />
					</Link> */}
				</div>
				{/* <div className="Rao-footer-bottom one">
					<div className="row">
						<div className="col-xl-6">
							<div className="Rao-copywright three">
								<p> &copy; 2024 CodeNest Technologies. All Rights Reserved.</p>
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
				</div> */}
			</div>
		</footer>
	);
}

export default FooterBottom;
