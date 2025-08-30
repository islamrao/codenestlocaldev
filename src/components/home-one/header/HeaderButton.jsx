import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import DesktopNav from "../../common/navigation/desktop-nav/DesktopNav";
import Dropdown from "../../common/navigation/desktop-nav/Dropdown";
import DropdownItem from "../../common/navigation/desktop-nav/DropdownItem";
import NavItem from "../../common/navigation/desktop-nav/NavItem";


function HeaderButton() {
	const { t, i18n } = useTranslation();
	const [language, setLanguage] = useState("en"); // Default language set to "en"

	// Function to change language
	const changeLanguage = (lang) => {
		i18n.changeLanguage(lang); // Change language in i18n
		setLanguage(lang); // Update state with selected language
	};

	return (
		<div className="header-btn header-btn-l1 ms-auto d-none d-xs-inline-flex " >
			<Link className="Rao-default-btn pill yellow-btn" to="/contact-us" style={{
				//   top: '',
				marginTop: '10px',
				height: '40px',
				width: '130px',
				padding: '1px 24px',
				marginRight: '10px',

			}}>
				<span className="Rao-label-up" style={{ textAlign: 'center', marginTop: '-10px' }}>{t("Contact Us")}</span>
				<span className="Rao-label-up">{t("Contact Us")}</span>
			</Link>



			<div className="dropdown  btn" style={{ padding: '30px' }}>
				<nav className="navbar site-navbar"   >
					<div className="menu-block-wrapper">
						<DesktopNav Link='#'>
							<NavItem dropdown title={` (${language.toUpperCase()})`} >
								<Dropdown>
									<DropdownItem url="#" onClick={(event) => { event.preventDefault(); changeLanguage("ar"); }} >
										<button > Arabic </button>
									</DropdownItem>
									<DropdownItem url="#" onClick={(event) => { event.preventDefault(); changeLanguage("en"); }}>
										<button> English </button>
									</DropdownItem>
									<DropdownItem url="#" onClick={(event) => { event.preventDefault(); changeLanguage("hi"); }} >
										<button > Hindi </button>
									</DropdownItem>
									<DropdownItem url="#" onClick={(event) => { event.preventDefault(); changeLanguage("es"); }} >
										<button > Spanish </button>
									</DropdownItem>
									<DropdownItem url="#" onClick={(event) => { event.preventDefault(); changeLanguage("ur"); }} >
										<button > Urdu </button>
									</DropdownItem>
								</Dropdown>
							</NavItem>
						</DesktopNav>
					</div>
				</nav>
			</div>
		</div>
	);
}

export default HeaderButton;
