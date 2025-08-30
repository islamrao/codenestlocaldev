import { Link } from "react-router-dom";
import FadeInUp from "./components/animation/FadeInUp";
import ErrorImg from "/src/assets/images/about/404.png";
import ArrowRightImg from "/src/assets/images/icon/arrow-right.svg";
import Star2Img from "/src/assets/images/v1/star2.png";
export default function ErrorPage() {
	return (
		<div className="section">
			<div className="container">
				<div className="Rao-errors-wrap">
					<div className="Rao-errors-thumb">
						<img src={ErrorImg} alt="Error" />
					</div>
					<div className="Rao-errors-title">
						<h2>
							We can’t find the page
							<span className="Rao-title-animation">
								you are looking for
								<span className="Rao-title-icon">
									<img src={Star2Img} alt="" />
								</span>
							</span>
						</h2>
					</div>
					<FadeInUp>
						<Link className="Rao-errors-btn" to="/">
							Return to homepage
							<span>
								<img src={ArrowRightImg} alt="arrow" />
							</span>
						</Link>
					</FadeInUp>
				</div>
			</div>
		</div>
	);
}
