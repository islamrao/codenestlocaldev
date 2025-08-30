import { Link, useNavigate } from "react-router-dom";
import StarImg from "../../../assets/images/v3/star.svg";
// import ShapeImg from "../../../assets/images/v1/shape1.png";
//import StarImg from "../../../assets/images/v1/star.png";
import { FadeInStaggerTwo, FadeInStaggerTwoChildren } from "../../animation/FadeInStaggerTwo";
import React, { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next"; //language Translator


// function TypingCircle() {
//     // Inline styles for the pulsing circle
//     const circleStyle = {
//         width: '40px',           // Adjust size as needed
//         height: '40px',
//         backgroundColor: 'black',
//         borderRadius: '50%',
//         animation: 'pulse 1s infinite ease-in-out',
//     };

//     return <div style={circleStyle}></div>;
// }



function HeroContent() {
	const { t } = useTranslation();
	const phrases = ["  HELLO!   ", "Welcome To   ", "Code Nest"];
	const [currentText, setCurrentText] = useState('');
	const [index, setIndex] = useState(0);
	const [isTyping, setIsTyping] = useState(true);
	const [isTypingVisible, setIsTypingVisible] = useState(false);
	const [cursorVisible, setCursorVisible] = useState(true);
	const [isPaused, setIsPaused] = useState(false); // New state to add pause
	const [email, setEmail] = useState(""); // State for email input

	const navigate = useNavigate();

	const handleSubmit = (e) => {
		e.preventDefault(); // Prevents the default form submission (full page reload)
		navigate("/Contact-Us", { state: { email } }); // Programmatically navigates to Contact Us page
	};



	useEffect(() => {
		if (!cursorVisible || isPaused) return;
		const interval = setInterval(() => {
			if (isTyping) {
				if (currentText.length < phrases[index].length) {
					setCurrentText(prev => prev + phrases[index][currentText.length]);
				} else {
					if (index === phrases.length - 1) {
						setCursorVisible(false);

					}
					setIsTyping(false);

					// Pause for a moment if "HELLO!" has been typed
					if (index === 0) {
						setIsPaused(true);
						setTimeout(() => {
							setIsPaused(false);
						}, 500); // Adjust pause duration (in milliseconds)
					}
					setIsTypingVisible(false); // Hide typing circle when done
				}
			} else {
				if (currentText.length > 0) {
					setCurrentText(prev => prev.slice(0, -1));
				} else {
					setIsTyping(true);
					setIndex((prevIndex) => (prevIndex + 1) % phrases.length);

				}
			}
		}, isTyping ? 100 : 80); // Adjust typing and deleting speed

		return () => clearInterval(interval);
	}, [currentText, isTyping, index, phrases]);

	return (
		<div className="Rao-hero-content">
			<FadeInStaggerTwo>
				<FadeInStaggerTwoChildren>
					<h1 style={{ color: '#333', fontFamily: "'Roboto', sans-serif", }}>
						<span className="Rao-title-animation">
							<span style={{
								display: 'flex',
								alignItems: 'center',
								gap: '1px',
								height: '10px', // Set a fixed height
								lineHeight: '20px', // Center the text vertically
							}}>
								{currentText} {isTyping && isTypingVisible && <TypingCircle />}
							</span>
						</span>
					</h1>

					<h1 style={{ color: '#333', fontFamily: "'Roboto', sans-serif", }}>
						<span className="Rao-title-animation">

							{t("HeroContent1")}


						</span>
					</h1>
				</FadeInStaggerTwoChildren>
				<FadeInStaggerTwoChildren>
					<p style={{
						color: '#333', fontFamily: "'Roboto', sans-serif",
					}}>
						{t("HeroContent2")}
					</p>
				</FadeInStaggerTwoChildren>

				<FadeInStaggerTwoChildren>
					<div className="Rao-hero-subscription">
						<form onSubmit={handleSubmit}>
							<input
								type="email"
								placeholder={t("HeroContent5")}
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
							/>
							<button id="Rao-hero-subscription-btn"  type="submit">
								<span className="Rao-label-up">{t("HeroContent3")}</span>
								<span className="Rao-label-up">{t("HeroContent3")}</span>
							</button>
						</form>
					</div>

					<div className="Rao-hero-rating">

						<ul>
							<li>
								<img src={StarImg} alt="StarImg" />
								<img src={StarImg} alt="StarImg" />
								<img src={StarImg} alt="StarImg" />
								<img src={StarImg} alt="StarImg" />
								<img src={StarImg} alt="StarImg" />
							</li>
							<li>{t("HeroContent4")}</li>
						</ul>
					</div>
				</FadeInStaggerTwoChildren>
			</FadeInStaggerTwo>
		</div>
	);
}

// Inline keyframes for pulse animation
const styles = document.createElement('style');
styles.innerHTML = `
@keyframes pulse {
    0%, 100% { transform: scale(1); }
    10% { transform: scale(1.3); }
}
`;
document.head.appendChild(styles);

export default HeroContent;
