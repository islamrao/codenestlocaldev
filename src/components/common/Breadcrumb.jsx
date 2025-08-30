import { Link } from "react-router-dom";
import HeroShape from "../../assets/images/v1/hero-shape.png";
import useScrollPosition from "../../hooks/useScrollPosition";

function BreadCrumb({ title }) {
	const scroll = useScrollPosition(); 
	return (
		<div className="Rao-breadcrumb" >
			
			<div className="container">
				{/* <div className="Rao-hero-section " style={{
			padding: '100px',
			margin: '10px',
			position: 'relative',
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
			</div> */}
				<h1 className="post__title" >{title}</h1>
				<nav className="breadcrumbs">
					<ul>
						<li>
							<Link to="/">Home</Link>
						</li>
						<li aria-current="page"> {title}</li>
					</ul>
				</nav>
			</div>
		</div>
	);
}


export default BreadCrumb;
