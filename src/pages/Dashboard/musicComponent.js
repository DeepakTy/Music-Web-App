import React from "react";
import styled from "styled-components";
import moment from 'moment';

const MusicContainer = styled.div`
display:flex;
flex-direction:column;
padding:10px;
width:300px;
box-shadow: 0 3px 10px 0 #aaa;
cursor:pointer;
`;

const CoverImage = styled.img`
height:362px;
object-fit:cover;
`;

const MusicName = styled.span`
font-size:18px;
font-weight:600;
color:black;
margin: 15px 0;
white-space:nowrap;
text-overflow:ellipsis;
overflow:hidden;
`;

const InfoColumn = styled.div`
display:flex;
flex-direction:row;
justify-content:space-between;
`;

const MusicInfo = styled.span`
font-size:16px;
font-weight:500;
color:black;
text-transform: capitalize;
`;

const MusicComponent = (props) => {
    const { artistName, releaseDate, trackId, primaryGenreName, artworkUrl100 } = props.music;

    return (

        <MusicContainer onClick={() => props.onMusicSelect(trackId)}>
            <CoverImage src={artworkUrl100} />
            <MusicName> {artistName}</MusicName>
            <InfoColumn>
                <MusicInfo>year: {moment(releaseDate).format("YYYY")}</MusicInfo>
                <MusicInfo>Type: {primaryGenreName}</MusicInfo>
            </InfoColumn>
        </MusicContainer>
    );
}

export default MusicComponent;