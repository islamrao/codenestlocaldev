import Star2Img from "../../../assets/images/v1/star2.png";
import StoryContent from "./StoryContent";
import StoryPhotos from "./StoryPhotos";
function Story() {
	return (
		<div className="section Rao-section-padding6">
			<div className="container">
				<div className="Rao-section-title center title-description">
					<h2>
						<span className="Rao-title-animation">
							We think our story is
							<span className="Rao-title-icon">
								<img src={Star2Img} alt="star" />
							</span>
						</span>
						worth sharing with you
					</h2>
					<p>
						Established in 2008, we began as a small but ambitious team. We understood the importance of
						creative and tech-savvy solutions to help businesses succeed in the ever-changing digital
						landscape.
					</p>
				</div>

				<StoryPhotos />

				<div className="Rao-story-content">
					<StoryContent />
				</div>
			</div>
		</div>
	);
}

export default Story;
