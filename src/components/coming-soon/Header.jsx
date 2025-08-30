import Logo from "../../assets/images/logo/hero-shape.png";
import { Link } from "react-router-dom";
function Header() {
	return (
		<div className="Rao-logo-section " 	style={{
			
			borderBottom: "1px solid #000", // Line color and thickness
			paddingBottom: "10px", // Optional: Adds spacing below the line
		}}>
			<div className="container" >
				<Link to="/">
					<img src={Logo} alt="Logo" style={{ width: "150px", height: "auto" }} />
				</Link>
			</div>
		</div>
	);
}

export default Header;
