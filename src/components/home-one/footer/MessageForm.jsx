import { useForm } from "react-hook-form";
import Field from "../../common/Field";
import emailjs from "emailjs-com";
import { useTranslation } from "react-i18next";

function ContactForm() {
	const { t } = useTranslation();
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm();

	// Function to handle form submission and send email
	const submitForm = (formData) => {
		console.log("Form Data Before Sending: ", formData);
		console.log("Submitting Form Data: ", formData);

		// EmailJS integration
		emailjs.send(
			"service_ka1w76i", // Replace with your EmailJS service ID
			"template_t0w126y", // Replace with your EmailJS template ID
			{
				form: "Notify",
				name1: formData.name,
				email1: formData.email,
				message1: formData.message,
			},
			"F0HTfk8EQldcq2Yyr" // Replace with your EmailJS user ID
		).then((result) => {
			console.log('Email successfully sent!', result.text);
			reset(); // Reset form after successful submission
			// alert("Message sent successfully!");
			window.location.href = "#";
		}).catch((error) => {
			console.error('Error sending email:', error);
		});
	};
	

	return (
		<form onSubmit={handleSubmit(submitForm)}>
			<div className="Rao-form-field">
				<Field error={errors.name}>
					<input
						{...register("name", { required: t("MessageFormFooter1") })}
						type="text"
						name="name"
						id="name"
						placeholder={t("MessageFormFooter2")}
					/>
				</Field>
			</div>
			<div className="Rao-form-field">
				<Field error={errors.email}>
					<input
						{...register("email", { required: t("MessageFormFooter3") })}
						type="email"
						name="email"
						id="email"
						placeholder={t("MessageFormFooter4")}
					/>
				</Field>
			</div>
			<div className="Rao-form-field">
				<Field error={errors.message}>
					<textarea
						{...register("message", { required: t("MessageFormFooter5") })}
						name="message"
						id="message"
						placeholder={t("MessageFormFooter5")}
					></textarea>
				</Field>
			</div>
			<button id="Rao-submit-btn2" type="submit" >
				{t("MessageFormFooter6")}
			</button>
		</form>
	);
}

export default ContactForm;
