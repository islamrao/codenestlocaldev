import FooterBottom from "./FooterBottom";
import FooterContent from "./FooterContent";
import MessageForm from "./MessageForm";

function Footer() {
	return (
		<footer className="Rao-footer-section2" style={{  }}>
			<div className="container">
				<div className="Rao-footer-top Rao-section-padding">
					<div className="row">
						<div className="col-lg-7">
							<FooterContent />
						</div>
						<div className="col-lg-5">
							<div className="Rao-form-wrap Rao-footer-title">
								<h4 style={{ fontWeight: "bold", color: "#000", fontSize: "2.0em" }} >Send us a message</h4>
								<MessageForm />
							</div>
						</div>
					</div>
				</div>
				<div className="Rao-footer-bottom">
					<div className="row">
						<FooterBottom />
					</div>
				</div>
			</div>
		</footer>
	);
}

export default Footer;
