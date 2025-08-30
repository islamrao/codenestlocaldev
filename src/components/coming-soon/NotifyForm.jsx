import { useForm } from "react-hook-form";
import FadeInUp from "../animation/FadeInUp";
import Field from "../common/Field";
import emailjs from 'emailjs-com';
function NotifyForm() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset,
	} = useForm();

	// Function to handle form submission and send email
	const submitForm = (formData) => {
		console.log("Submitting Form Data: ", formData);

		// EmailJS integration
		emailjs.send(
			"service_ka1w76i",       // Replace with your EmailJS service ID
			"template_t0w126y",       // Replace with your EmailJS template ID
			{
				form: "Notify",
				name1: formData.name,
				email1: formData.email,
				message1: formData.message,
			},
			"F0HTfk8EQldcq2Yyr"            // Replace with your EmailJS user ID
		).then((result) => {
			console.log('Email successfully sent!', result.text);
			reset(); // Reset form after successful submission
			alert("Message sent successfully!");
			history.push("/");
		}).catch((error) => {
			console.error('Error sending email:', error.text);
		});
	};

	return (
		<FadeInUp>
			<form onSubmit={handleSubmit(submitForm)}>
				<div className="Rao-hero-subscription" style={{
					maxwidth: '500px',
					margin: '0 auto',
					position: 'relative'
				}}>
					<Field error={errors.email}>
						<input
							{...register("email", { required: "Email is required." })}
							type="email"
							name="email"
							id="email"
							placeholder="Enter your email"
						/>
					</Field>

					<button type="submit" id="Rao-hero-subscription-btn">
						Get Notified
					</button>
					<p>We do not share your information with any third party & no spam*</p>
				</div>
			</form>
		</FadeInUp>
	);
}

export default NotifyForm;
