import FadeInRight from "../../animation/FadeInRight";
import HeroContent from "./HeroContent";
import HeroThumbs from "./HeroThumbs";
import HeroShape from "../../../assets/images/v1/hero-shape.png";
import useScrollPosition from "../../../hooks/useScrollPosition";

function HeroSection() {
	const scroll = useScrollPosition();
	return (
		<div className="Rao-hero-section " style={{
			padding: '100px',
			margin: '10px',
			// backgroundColor:'#fefcfb',
		}}>
			<div className="Rao-hero-shapev7" style={{ position: 'absolute', top: 0 }}>

				<img src={HeroShape} alt="Hero Shape"
					style={
						{
							position: 'auto', left: 0,
							opacity: scroll ? 0 : 1, // Scroll hone par opacity change
							transform: scroll ? 'translateX(30px) scale(0.5)' : 'translateY(0) scale(0.5)', // Move up and scale down
							transition: 'opacity 0.3s ease, transform 0.3s ease' // Smooth transition
						}
					}

				/>
			</div>
			<div className="container position-relative">

				<div className="row">
					<div className="col-lg-8">
						<HeroContent />
					</div>
					<div className="col-lg-4">
						<FadeInRight>
							<HeroThumbs />
						</FadeInRight>
					</div>
				</div>
			</div>
		</div>
	);
}

export default HeroSection;
