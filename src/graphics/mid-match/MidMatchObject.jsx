import React, {useState, useEffect} from 'react';
import { ReactFitty } from "react-fitty";
import { useReplicant } from '../utils/hooks';
import styled from 'styled-components';
import Microphone from '../assets/images/microphone.svg'
import HitstunImage from '../assets/images/Logo_Transparent_Background.png'
import BruCityImage from '../assets/images/Bru_City.png'
import CommunityImage from '../assets/images/Community_Logo.png'
import RemixImage from '../assets/images/remixlogo_updated.png'
const NODECG_BUNDLE = 'nodecg-smashcontrol-react';


export const MidMatchObject = () => {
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
			<MicSVG src={Microphone}></MicSVG>
            <CommentatorInfo>
				<CommentatorName><ReactFitty minSize={12} maxSize={48}>{setInfo.commentator1}</ReactFitty></CommentatorName>
				<CommentatorName><ReactFitty minSize={12} maxSize={48}>{setInfo.commentator2}</ReactFitty></CommentatorName>
			</CommentatorInfo>
			<HitstunImageCont>
				<Sponsor src={HitstunImage} />
			</HitstunImageCont>
			<GameBlock></GameBlock>
			<CameraBlock></CameraBlock>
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
	background: linear-gradient(321deg, #D3016E, #FAE41B);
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
const MicSVG = styled.img`
	position: absolute;
	height: 150px;
	width: 150px;
	top: 15px;
	left: 100px;
`


const GameBlock = styled.div`
    position: absolute;
	background: black;
    top: 200px;
    left: 20px;
	height: 750px;
	width: 1000px;
`
const CameraBlock = styled.div`
    position: absolute;
	background: black;
    top: 375px;
    right: 20px;
	height: 400px;
	width: 800px;
`

const CommentatorInfo = styled.div`
    display: grid;
	grid-template-rows: 1fr 1fr;
    position: absolute;
    left: 250px;
	width: 600px;
    top: 25px;
    & > * {
        overflow: hidden;
    }
`
const CommentatorName = styled.div`
    color: black;
	margin-bottom: 10px;
`

const HitstunImageCont = styled.div`
	position: absolute;
	right: 80px;
	top: -200px;
	height: 700px;
	width: 700px;
`
const Sponsor = styled.img`
	position: absolute;
	height: 100%;
	width: 100%;
	margin: auto;
`
const SponsorImages = styled.div`
	position: absolute;
	right: 85px;
	bottom: 15px;
	height: 275px;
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