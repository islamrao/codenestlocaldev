import StarImg from "../../../assets/images/v2/star.svg";
function TestimonialCard({ testimonial: { rating, content, author, designation, img } }) {
	return (
		<div className="Rao-testimonial-wrap Rao-testimonial-wrap2">
			<div className="Rao-testimonial-rating">
				<ul>
					{[...Array(rating)].map(() => (
						<li key={crypto.randomUUID()}>
							<img src={StarImg} alt="StarImg" />
						</li>
					))}
				</ul>
			</div>
			<div className="Rao-testimonial-data">
				<p>{`"${content}"`}</p>
			</div>
			<div className="Rao-testimonial-author">
				<div className="Rao-testimonial-author-thumb">
					<img src={img} alt="author" />
				</div>
				<div className="Rao-testimonial-author-data">
					<p>
						{author} <span>{designation}</span>
					</p>
				</div>
			</div>
		</div>
	);
}

export default TestimonialCard;
