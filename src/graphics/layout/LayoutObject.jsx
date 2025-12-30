import React, {useState, useEffect} from 'react';
import { ReactFitty } from "react-fitty";
import { useReplicant } from '../utils/hooks';
import styled from 'styled-components';
import HitstunImage from '../assets/images/Logo_Transparent_Background.png'
import BruCityImage from '../assets/images/Bru_City.png'
import CommunityImage from '../assets/images/Community_Logo.png'
import RemixImage from '../assets/images/remixlogo_updated.png'
import CountryFlags from '../assets/images/country_flags/*.svg'

const NODECG_BUNDLE = 'nodecg-smashcontrol-react';

export const LayoutObject = () => {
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
            <TournamentInfo>
				<TournamentText1>{"Hitstun 7: Last Call"}</TournamentText1>
                <BracketLocation><ReactFitty maxSize={48}>{setInfo.bracketlocation}</ReactFitty></BracketLocation>
				<TournamentText2>{"Dallas, TX Jan 9-11"}</TournamentText2>
            </TournamentInfo>
            <Player1Info>
				<PlayerCamera></PlayerCamera>
				<PlayerScore>{setInfo.player1score}</PlayerScore>
				<PlayerCountry src={CountryFlags[setInfo.player1country]}></PlayerCountry>
                <PlayerName><ReactFitty minSize={12} maxSize={32}>{setInfo.player1tag}</ReactFitty></PlayerName>
                <PlayerPorts>
					<Port filled={Number(setInfo.player1port) === 1} portnum={1}></Port>
					<Port filled={Number(setInfo.player1port) === 2} portnum={2}></Port>
					<Port filled={Number(setInfo.player1port) === 3} portnum={3}></Port>
					<Port filled={Number(setInfo.player1port) === 4} portnum={4}></Port>
				</PlayerPorts>
            </Player1Info>
			<GamePlaceholder></GamePlaceholder>
            <Player2Info>
				<PlayerCamera></PlayerCamera>
				<PlayerScore>{setInfo.player2score}</PlayerScore>
				<PlayerCountry src={CountryFlags[setInfo.player2country]}></PlayerCountry>
                <PlayerName><ReactFitty minSize={12} maxSize={32}>{setInfo.player2tag}</ReactFitty></PlayerName>
                <PlayerPorts>
					<Port filled={Number(setInfo.player2port) === 1} portnum={1}></Port>
					<Port filled={Number(setInfo.player2port) === 2} portnum={2}></Port>
					<Port filled={Number(setInfo.player2port) === 3} portnum={3}></Port>
					<Port filled={Number(setInfo.player2port) === 4} portnum={4}></Port>
				</PlayerPorts>
            </Player2Info>
			<HitstunImageCont>
				<Sponsor src={HitstunImage} />
			</HitstunImageCont>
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
	background: linear-gradient(321deg, #D3016E, #00D9F9);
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

const Player1Info = styled.div`
    display: grid;
	grid-template-columns: 40px 60px 200px;
    grid-template-rows: 500px 60px 60px;
	background: #43858C;
    position: absolute;
    text-align: center;
    color: black;
    width: 300px;
    height: 560px;
`

const PlayerCamera = styled.div`
	position: relative;
	background: black;
	height: 500px;
	width: 300px;
	grid-column-start: 1;
	grid-column-end: 3;
`
const PlayerScore = styled.div`
    position: relative;
    color: black;
    width: 40px;
	height: 100%;
    font-size: 42px;
	line-height: 60px;
	grid-row-start: 2;
`
const PlayerCountry = styled.img`
	grid-column-start: 2;
	margin: auto;
`

const PlayerName = styled.div`
    position: relative;
    height: 100%;
    width: 95%;
    line-height: 60px;
	margin-left: 5px;
	margin-right: 5px;
`

const PlayerPorts = styled.div`
	grid-row-start: 3;
	display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
	position: absolute;
	height: 50px;
	width: 150px;
	top: 10px;
	left: 75px;
`

const Player2Info = styled.div`
    display: grid;
	grid-template-columns: 40px 60px 200px;
    grid-template-rows: 500px 60px 60px;
	background: #43858C;
    position: absolute;
    text-align: center;
    color: black;
    width: 300px;
    height: 560px;
	right: 0px;
`
const GamePlaceholder = styled.div`
	position:absolute;
	top:75px;
	left: 310px;
	height: 975px;
	width: 1300px;
	background: black;

`
const TournamentInfo = styled.div`
	display: grid;
	grid-template-columns: 1fr 2fr 1fr;
    position: absolute;
    top: 15px;
    height: 35px;
    line-height: 40px;
    width: 1275px;
    left: 325px;
    font-size: 26px;
    text-align: center;
`

const TournamentText1 = styled.div`
	grid-column-start: 1;
`
const TournamentText2 = styled.div`
	grid-column-start: 4;
`
const BracketLocation = styled.div`
	grid-column-start: 2;
	grid-column-end: 4;
`

const Port = styled.div`
    border: 3px solid black;
    width: 15px;
    height: 15px;
	border-radius: 25px;
    background: ${props => {
        if(props.filled){
            switch(props.portnum){
                case 1:
                    return `#ed3636`;
                case 2:
                    return `blue`;
                case 3:
                    return `#ffdf1a`;
                case 4:
                    return `#4eb94e`;
            }   
        }
    }}
`
const HitstunImageCont = styled.div`
	position: absolute;
	left: 0;
	bottom: 100px;
	height: 300px;
	width: 300px;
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
	width: 300px;
	.sponsor-image {
		opacity: 0;
		transition: opacity 1s ease-in-out;
		object-fit: contain;
	}
	.active {
		opacity: 1;
	}
`