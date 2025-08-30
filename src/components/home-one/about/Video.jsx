import { useState } from "react";
import ModalVideo from "react-modal-video";
import PlayBtnImg from "../../../assets/images/v1/play-btn.svg";
import VideoBg from "../../../assets/images/v1/video-bg.png";
import FadeInUp from "../../animation/FadeInUp";

function Video() {
	// const [isOpen, setOpen] = useState(false);

	// return (
	// 	<FadeInUp className="Rao-video-wrap">
	// 		<img src={VideoBg} alt="VideoBg" />
	// 		<ModalVideo
	// 			channel="youtube"
	// 			youtube={{ autoplay: 0 }}
	// 			isOpen={isOpen}
	// 			videoId="Vx2aLNgGoAE"
	// 			onClose={() => setOpen(false)}
	// 		/>
	// 		{/* <button className="Rao-video-popup play-btn1 video-init" onClick={() => setOpen(false)}>
	// 			<img src={PlayBtnImg} alt="PlayBtnImg" />
	// 		</button> */}
	// 	</FadeInUp>
	// );
}

export default Video;
