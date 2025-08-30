/* eslint-disable for-direction */
import useScrollPosition from "../../../hooks/useScrollPosition";
import DesktopNav from "../../common/navigation/desktop-nav/DesktopNav";
import Dropdown from "../../common/navigation/desktop-nav/Dropdown";
import DropdownItem from "../../common/navigation/desktop-nav/DropdownItem";
import NavItem from "../../common/navigation/desktop-nav/NavItem";
import { menuItemsData } from "../../common/navigation/mobile-nav/menuItemsData";
import MobileNavbar from "../../common/navigation/mobile-nav/MobileNavbar";
import HeaderButton from "./HeaderButton";
import HeaderLogo from "./HeaderLogo";
import { useTranslation } from "react-i18next"; // Import useTranslation



function Header() {
	const scroll = useScrollPosition();
	const { t } = useTranslation(); // Get i18n instance


	return (
		<header
			// className={' site-header site-header--menu-center Rao-header-section Rao-header2 bg-light2 ${scroll ? "sticky-menu" : ""}'} 
			className={`site-header site-header--menu-center Rao-header-section Rao-header7  ${scroll ? "sticky-menu" : ""}`}
			style={{ padding: '1px 24px', backgroundColor: scroll ? '#fefcfb' : 'transparent' }}
			id="sticky-menu">
			<div className="container">
				<nav className="navbar site-navbar">
					<HeaderLogo />
					<div className="menu-block-wrapper" >
						<DesktopNav>
							<NavItem title={t("home")} url="/"> {t("home")} </NavItem>

							<NavItem dropdown title={t("Products")}>
								<Dropdown>
									<DropdownItem url="coming-soon">{t("Portfolio")}</DropdownItem>
									<DropdownItem url="coming-soon">{t("Pricing")}</DropdownItem>
									<DropdownItem dropdown title={t("Services")}>
										<Dropdown noShape>
											<DropdownItem url="coming-soon">{t("Service")}</DropdownItem>
											<DropdownItem url="coming-soon">{t("Service Details")}</DropdownItem>
										</Dropdown>
									</DropdownItem>
									<DropdownItem dropdown title={t("Team")}>
										<Dropdown noShape>
											<DropdownItem url="coming-soon">{t("Team")}</DropdownItem>
											<DropdownItem url="coming-soon">{t("Team Details")}</DropdownItem>
										</Dropdown>
									</DropdownItem>
									{/* <DropdownItem dropdown title={"Portfolio"} >
										<Dropdown noShape>
											<DropdownItem url="coming-soon">Portfolio One Column</DropdownItem>
											<DropdownItem url="coming-soon">Portfolio Two Column</DropdownItem>
											<DropdownItem url="coming-soon">Portfolio Details</DropdownItem>
										</Dropdown>
									</DropdownItem> */}
									<DropdownItem dropdown title={t("Utility")}>
										<Dropdown noShape>
											<DropdownItem url="coming-soon">{t("FAQ")}</DropdownItem>
											{/* <DropdownItem url="error-page">Error Page</DropdownItem> */}
											{/* <DropdownItem url="testimonial">Testimonial</DropdownItem> */}
											{/* <DropdownItem url="coming-soon">Coming Soon</DropdownItem> */}
										</Dropdown>
									</DropdownItem>
									<DropdownItem url="coming-soon">{t("About")}</DropdownItem>
									{/* <DropdownItem dropdown title="Account">
										<Dropdown noShape>
											<DropdownItem url="sign-up">Sign Up</DropdownItem>
											<DropdownItem url="sign-in">Sign In</DropdownItem>
											<DropdownItem url="reset-password">Reset Password</DropdownItem>
										</Dropdown>
									</DropdownItem> */}
								</Dropdown>
							</NavItem>
							<NavItem dropdown title={t("Blog")}>
								<Dropdown>
									<DropdownItem url="coming-soon">{t("Our Blogs")}</DropdownItem>
									{/* <DropdownItem url="blog-grid">Blog Grid</DropdownItem> */}
									{/* <DropdownItem url="single-blog">Blog Details</DropdownItem> */}
								</Dropdown>
							</NavItem>
							<NavItem url="coming-soon">{t("About")}</NavItem>
						</DesktopNav>
					</div>
					<HeaderButton />

					<MobileNavbar menuItemsData={menuItemsData} title="Code Nest" />
				</nav>
			</div>
		</header>
	);
}

export default Header;
