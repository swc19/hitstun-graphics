import React, {useState, useEffect} from 'react';
import { ReactFitty } from "react-fitty";
import { useReplicant } from '../utils/hooks';
import styled from 'styled-components';
import HitstunImage from '../assets/images/Logo_Transparent_Background.png'
import BruCityImage from '../assets/images/Bru_City.png'
import CommunityImage from '../assets/images/Community_Logo.png'
import RemixImage from '../assets/images/remixlogo_updated.png'
const NODECG_BUNDLE = 'nodecg-smashcontrol-react';


export const BRBObject = () => {
    const [setInfo] = useReplicant('setInfo', {}, {namespace: NODECG_BUNDLE});
	const [currentIndex, setCurrentIndex] = useState(0);
		useEffect(() => {
			const id = setInterval(() => setCurrentIndex((prev) => (prev + 1) % 3), 15000);

			return () => {
			clearInterval(id);
			};
	}, []);
    return(
        <Container>
			<HitstunImageCont>
				<Sponsor src={HitstunImage} />
			</HitstunImageCont>
			<BRBText>We'll<br />Be <br />Right <br/> Back! <br/></BRBText>
			<SponsorImages>
				<Sponsor className={`sponsor-image ${(currentIndex === 0)? 'active': ''}`} src={BruCityImage} />
				<Sponsor className={`sponsor-image ${(currentIndex === 1)? 'active': ''}`} src={CommunityImage} />
				<Sponsor className={`sponsor-image ${(currentIndex === 2)? 'active': ''}`} src={RemixImage} />
			</SponsorImages>
        </Container>
    )
    
}
// color palette:
// #FAE41B - yellow
// #EE5DA0 - pink
// #D3016E - red
// #EAB6FC - light pink
// #7E3899 - purple
// #A1EFF8 - aqua
// #F7D1E5 - dull pink
// #43858C - turquiose
// #00D9F9 - blue
// #F3E793 - dull yellow
// #006D7D - dark turquiose

const Container = styled.div`
    display: block; 
    font-family: Sancreek;
    width: 1920px;
    height: 1080px;
	background: linear-gradient(321deg, #006D7D, #EE5DA0);
    -webkit-animation: backgroundgradient 30s ease infinite;
	animation: backgroundgradient 30s ease infinite;
	background-size: 400% 400%;

	@-webkit-keyframes backgroundgradient {
		0%{background-position:9% 0%}
		50%{background-position:92% 100%}
		100%{background-position:9% 0%}
	}
	@keyframes backgroundgradient {
		0%{background-position:9% 0%}
		50%{background-position:92% 100%}
		100%{background-position:9% 0%}
	}
`

const BRBText = styled.div`
	position: absolute;
	font-size: 172px;
	height: 100%;
	width: 100%;
	top: 50px;
	text-align: center;
`

const HitstunImageCont = styled.div`
	position: absolute;
	left: 0;
	top: 0px;
	height: 600px;
	width: 600px;
`

const Sponsor = styled.img`
	position: absolute;
	height: 100%;
	width: 100%;
`
const SponsorImages = styled.div`
	position: absolute;
	right: 0;
	bottom: 100px;
	height: 300px;
	width: 650px;
	.sponsor-image {
		opacity: 0;
		transition: opacity 1s ease-in-out;
		object-fit: contain;
	}
	.active {
		opacity: 1;
	}
`