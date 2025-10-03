import { useState, useEffect } from "react";
import axios from "axios";
import styled from "styled-components";
import moment from 'moment';

const API_KEY = "1c51d627";

const Container = styled.div`
display:flex;
flex-direction:row;
padding:20px 30px;
justify-content:start;
border-bottom:1px solid lightgray;
`;

const CoverImage = styled.img`
height:352px;
object-fit:cover;
`;

const InfoColumn = styled.div`
display:flex;
flex-direction:column;
margin: 0px 20px 20px 20px;
`;

const MusicName = styled.span`
font-size:22px;
font-weight:600;
color:black;
margin: 5px 0;
white-space:nowrap;
text-overflow:ellipsis;
overflow:hidden;
text-transform:capitalize;
`;

const MusicInfo = styled.span`
font-size:16px;
font-weight:500;
color:black;
margin: 4px 0;
text-overflow:ellipsis;
overflow:hidden;
text-transform:capitalize;
&  span{
    opacity:0.5;
}
`;

const Close = styled.span`
font-size:16px;
font-weight:600;
color:black;
background:lightgray;
height:fit-content;
padding:8px;
border-radius:50%;
cursor:pointer;
opacity:0.8;
display:flex;
justify-content:end;
`;

const MusicInfoComponent = (props) => {
    const [musicInfo, setMusicInfo] = useState();
    const { selectedMusic } = props;

    useEffect(() => {
        axios.get(`https://itunes.apple.com/lookup?id=${selectedMusic}`)
            .then((response) => setMusicInfo(response?.data?.results?.[0]));
    }, [selectedMusic]);

    console.log(musicInfo);
    return (
        <Container>

            {musicInfo ?
                <>
                    <CoverImage src={musicInfo?.artworkUrl100} />
                    <InfoColumn>
                        <MusicName>
                           Artist Name: {musicInfo?.artistName}
                        </MusicName>

                        <MusicInfo>
                            Collection Name: <span>{musicInfo?.collectionName}</span>
                        </MusicInfo>
                        <MusicInfo>
                            Year: <span>{moment(musicInfo?.releaseDate).format("YYYY")}</span>
                        </MusicInfo>
                        <MusicInfo>
                            Country: <span>{musicInfo?.country}</span>
                        </MusicInfo>
                        <MusicInfo>
                            CensorName: <span>{musicInfo?.trackCensoredName}</span>
                        </MusicInfo>
                        <MusicInfo>
                            Released: <span>{moment(musicInfo?.Released).format("YYYY-MM-DD")}</span>
                        </MusicInfo>
                        <MusicInfo>
                            TrackCount: <span>{musicInfo?.trackCount}</span>
                        </MusicInfo>
                        <MusicInfo>
                            TrackName: <span>{musicInfo?.trackName}</span>
                        </MusicInfo>
                        <MusicInfo>
                            Track Price: <span>{musicInfo?.trackPrice}</span>
                        </MusicInfo>
                        <MusicInfo>
                            Collection Price: <span>{musicInfo?.collectionPrice}</span>
                        </MusicInfo>
                        <MusicInfo>
                            Track Number: <span>{musicInfo?.trackNumber}</span>
                        </MusicInfo>

                    </InfoColumn>

                    <Close onClick={() => props.onMusicSelect()}>X</Close>
                </> : "Loading..."}
        </Container>

    );
}

export default MusicInfoComponent;