import BreadCrumb from "../../components/common/Breadcrumb";
import Testimonial from "../../components/home-one/testimonial";
import ServiceDetails from "../../components/service/WebDevelopment";
function WebDevService() {
	return (
		<>
			<BreadCrumb title="Web Development" />
			<ServiceDetails />
			<Testimonial />
		</>
	);
}

export default WebDevService;
