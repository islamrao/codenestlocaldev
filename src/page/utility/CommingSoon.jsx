import Countdown from "react-countdown";
import CountDownRenderer from "../../components/coming-soon";

function CommingSoon() {
	return (
		<>
			<Countdown date="July 31, 2025" renderer={CountDownRenderer} />
		</>
	);
}

export default CommingSoon;
