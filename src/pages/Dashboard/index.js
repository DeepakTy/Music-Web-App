import { useState, useEffect } from "react";
import axios from "axios";
import styled from "styled-components";
import musicIcon from "../../assets/icons/musicColorIcon.png";
import searchIcon from "../../assets/icons/searchIcon.svg";
import MusicComponent from "./musicComponent";
import MusicInfoComponent from "./musicInfoComponent";
import { useNavigate } from "react-router-dom";

const API_KEY = "1c51d627";

const Container = styled.div`
display:flex;
flex-direction:column;
`;

const Header = styled.div`
display:flex;
flex-direction:row;
background-color:black;
color:white;
padding:10px;
font-size:25px;
font-weight:bold;
box-shadow:0 3px 6px 0 #555;
justify-content:space-between;
align-items:center; 
`;

const AppName = styled.div`
display:flex;
flex-direction:row;
align-items:center;
`;

const MusicImage = styled.img`
width:48px;
height:48px;
margin:15px;
`;

const AddMusic = styled.span`
display:flex;
flex-direction:row;
padding:10px 10px;
color:black;
background-color:white;
align-items:center;
border-radius:6px;
width:auto;
height:50px;
cursor:pointer;
`;

const SearchBox = styled.div`
display:flex;
flex-direction:row;
padding:10px 10px;
background-color:white;
align-items:center;
border-radius:6px;
margin-left:20px;
width:50%;
`;


const SearchIcon = styled.img`
width:32px;
height:32px;
`;

const SearchInput = styled.input`
color:black;
font-size:16px;
font-weight:bold;
border:none;
outline:none;
margin-left:15px;
`;

const MusicListContainer = styled.div`
display:flex;
flex-direction:row;
flex-wrap:wrap;
padding:30px;
gap=24px;
// justify-content:center;
`;

const Dashboard = () => {

    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState();
    const [timeoutId, setTimeoutId] = useState();
    const [musicList, setMusicList] = useState([]);
    const [selectedMusic, onMusicSelect] = useState();
    const [autoSelect, setAutoSelect] = useState([]);

    useEffect(() => {
        const response = axios.get(`https://itunes.apple.com/search?term="a"&entity=song&limit=10`)
            .then((e) => {
                setAutoSelect(e.data.results);
            })
    }, []);

    const fetchData = async (searchString) => {
        const response = await axios.get(`https://itunes.apple.com/search?term=${searchString}&entity=song&limit=10`);
        setMusicList(response.data.results);
    };

    const onTextChange = (event) => {
        clearTimeout(timeoutId);
        setSearchQuery(event.target.value);
        const timeout = setTimeout(() => fetchData(event.target.value), 500);
        setTimeoutId(timeout);
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate('/');
    };

    return (
        <Container>
            <Header>
                <AppName>
                    <MusicImage src={musicIcon} />
                    Music-Web-App
                </AppName>

                <AddMusic onClick={() => navigate("/addmusic")}>
                    <span>Add Music</span>
                </AddMusic>

                <SearchBox>
                    <SearchIcon src={searchIcon} />
                    <SearchInput
                        placeholder="Search Music"
                        value={searchQuery}
                        onChange={onTextChange}
                    />
                </SearchBox>


                <AddMusic onClick={() => handleLogout()}>
                    <span>Logout</span>
                </AddMusic>
            </Header>

            {selectedMusic &&
                <MusicInfoComponent selectedMusic={selectedMusic} onMusicSelect={onMusicSelect} />
            }

            <MusicListContainer>
                {musicList?.length > 0 ?
                    musicList.map((music, index) => (
                        <MusicComponent key={index} music={music} onMusicSelect={onMusicSelect} />
                    ))
                    :
                    autoSelect.map((music, index) => (
                        <MusicComponent key={index} music={music} onMusicSelect={onMusicSelect} />
                    ))
                }
            </MusicListContainer>

        </Container>
    );
}

export default Dashboard;