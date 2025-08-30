import CountUp from "react-countup";
import { FadeInStaggerTwo, FadeInStaggerTwoChildren } from "../../animation/FadeInStaggerTwo";
import { useTranslation } from "react-i18next"; // Import useTranslation

function AboutCounter() {
	const { t } = useTranslation();
	return (

		<div className="Rao-counter-section  bg-3">
			<div className="container">
				<div className="Rao-counter-title">
					<p style={{ color: 'black' }}>{t("AboutCounter1")}</p>
				</div>

				<FadeInStaggerTwo className="Rao-counter-wrap3">
					<FadeInStaggerTwoChildren className="Rao-counter-data3">
						<h2 style={{ color: 'black' }}>
							<span className="Rao-counter">
								<CountUp end={11} duration={3} redraw={true} enableScrollSpy />
							</span>
							+
						</h2>
						<p style={{ color: 'black' }}>{t("AboutCounter2")}</p>
					</FadeInStaggerTwoChildren>
					<FadeInStaggerTwoChildren className="Rao-counter-data3">
						<h2 style={{ color: 'black' }}>
							<span className="Rao-counter">
								<CountUp end={95} duration={3} redraw={true} enableScrollSpy />
							</span>
							%
						</h2>
						<p style={{ color: 'black' }}>{t("AboutCounter2.1")}</p>
					</FadeInStaggerTwoChildren>
					<FadeInStaggerTwoChildren className="Rao-counter-data3">
						<h2 style={{ color: 'black' }}>
							<span className="Rao-counter">
								<CountUp end={500} duration={3} redraw={true} enableScrollSpy />
							</span>
							+
						</h2>
						<p style={{ color: 'black' }}>{t("AboutCounter2.2")}</p>
					</FadeInStaggerTwoChildren>
					<FadeInStaggerTwoChildren className="Rao-counter-data3">
						<h2 style={{ color: 'black' }}>
							<span className="Rao-counter">
								<CountUp end={95} duration={3} redraw={true} enableScrollSpy />
							</span>
							%
						</h2>
						<p style={{ color: 'black' }}>{t("AboutCounter2.3")}</p>
					</FadeInStaggerTwoChildren>
				</FadeInStaggerTwo>
			</div>
		</div>
	);
}

export default AboutCounter;
