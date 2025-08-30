import { Link } from "react-router-dom";
// import Logo from "../../../assets/images/logo/logo-white.svg";
import Logo from "../../../assets/images/v1/hero-shape.png";
import useScrollPosition from "../../../hooks/useScrollPosition";
function HeaderLogo() {
	const scroll = useScrollPosition();
	return (
		<div
			style={{
				opacity: scroll ? 1 : 0,
				transition: 'opacity 0.01s ease'
			}}
			className="brand-logo">
			<Link to="/">
				<img src={Logo} alt="Logo" className="light-version-logo"
					style={{ width: '120px', height: 'auto' }} // Adjust these values as needed
				/>
			</Link>
		</div>
	);
}

export default HeaderLogo;
