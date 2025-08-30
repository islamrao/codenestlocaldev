import { useForm } from "react-hook-form";
import { useLocation } from "react-router-dom";
import emailjs from "emailjs-com";
import ContactThumb from "../../assets/images/contact/contact-thumb.png";
// import Star2Img from "../../assets/images/v1/star2.png";
import FadeInRight from "../animation/FadeInRight";
import Field from "../common/Field";
import { useTranslation } from "react-i18next"; // Import useTranslation


function ContactForm() {
	const { t } = useTranslation();
	const location = useLocation();
	const defaultEmail = location.state?.email || ""; // Retrieve email from state or set to empty string if undefined

	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm({
		defaultValues: {
			email: defaultEmail, // Set default email value here
		},
	});

	// Function to handle form submission and send email
	const submitForm = (formData) => {
		console.log("Submitting Form Data: ", formData);

		// EmailJS integration
		emailjs.send(
			"service_ka1w76i",       // Replace with your EmailJS service ID
			"template_t0w126y",       // Replace with your EmailJS template ID
			{
				form: "Contact US",
				name1: formData.name,
				email1: formData.email,
				phone1: formData.phone,
				message1: formData.message,
			},
			"F0HTfk8EQldcq2Yyr"            // Replace with your EmailJS user ID
		).then((result) => {
			console.log('Email successfully sent!', result.text);
			reset(); // Reset form after successful submission
			window.location.href = "/";
		}).catch((error) => {
			console.error('Error sending email:', error.text);
		});
	};

	return (
		<div className="section Rao-section-padding">
			<div className="container">
				<div className="row">
					<div className="col-lg-8">
						<div className="Rao-section-title">
							<h2>
								<span className="Rao-title-animation">
									{t("contactForm.contactUsFor")}
									{/* <span className="Rao-title-icon">
										<img src={Star2Img} alt="Star" />
									</span> */}
								</span>
								{t("contactForm.personalExperience")}
							</h2>
						</div>
					</div>
				</div>

				<div className="row">
					<div className="col-lg-5 order-lg-2">
						<FadeInRight className="Rao-contact-thumb ">
							<img src={ContactThumb} alt="Contact Thumb" />
						</FadeInRight>
					</div>
					<div className="col-lg-7">
						<div className="Rao-main-form">
							<form onSubmit={handleSubmit(submitForm)}>
								<div className="Rao-main-field">
									<Field label={t("contactForm.nameLabel")} error={errors.name}>
										<input
											{...register("name", { required: t("contactForm.nameRequired") })}
											type="text"
											name="name"
											id="name"
										/>
									</Field>
								</div>
								<div className="Rao-main-field">
									<Field label={t("contactForm.emailLabel")} error={errors.email}>
										<input
											{...register("email", { required: t("contactForm.emailRequired") })}
											type="email"
											name="email"
											id="email"
										/>
									</Field>
								</div>
								<div className="Rao-main-field">
									<Field label={t("contactForm.phoneLabel")} error={errors.phone}>
										<input
											{...register("phone", { required: t("contactForm.phoneRequired") })}
											type="tel"
											name="phone"
											id="phone"
										/>
									</Field>
								</div>
								<div className="Rao-main-field">
									<Field label={t("contactForm.messageLabel")} error={errors.message}>
										<textarea
											{...register("message", { required: t("contactForm.messageRequired") })}
											name="message"
											id="message"
										></textarea>
									</Field>
								</div>
								<button id="Rao-main-btn" type="submit">
									{t("contactForm.sendMessage")}
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ContactForm;
