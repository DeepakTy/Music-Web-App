import React, { useContext, useState } from 'react';
import { Row, Col, Container } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import VisibilityOffOutlinedIcon from '@mui/icons-material/VisibilityOffOutlined';
import "../../assets/styles/common.scss";
import checkValidation from "../../utils/validation";
import { useDispatch, useSelector } from 'react-redux';
import MusicLogo from "../../assets/icons/music.png";
import ToastNotification from '../../commonComponents/Toast';
import ReusableButton from '../../commonComponents/Button';
import LabelWithInput from '../../commonComponents/input/LabelWithInput';
import CircularProgress from '@mui/material/CircularProgress';
import { signUpCallAPI } from '../../store/signUp/action';

const SignUp = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [conf, setConf] = ToastNotification();
    const [isPassVisible, setIsPassVisible] = useState(false);
    const [isConfirmPassVisible, setIsConfirmPassVisible] = useState(false);
    const [isError, setIsError] = useState(false);

    const loginLoader = useSelector((state) => state?.sendOtpReducer?.loading);

    const [formValue, setformValue] = useState({
        email: '',
        password: '',
        confirmPassword:''
    });

    const handleSignIn = () => {
        navigate('/login');
    };

    const handleSubmit = () => {
        const error = checkValidation(formValue);
        setIsError(error);
        if (error.submit) {
            let body = {
                email: formValue?.email?.toLowerCase(),
                password: formValue?.password,
            };
            dispatch(
                signUpCallAPI(body, {
                    run: true,
                    handleFunction: (res) => handleRedirect(res),
                    navigate: navigate,
                    error:true,
                    handleError: (res) => handleErrorFunction(res),
                })
            );
        }
    };

    const handleRedirect = (res) => {
            setConf({
                msg: 'user create successfully!',
                variant: 'success',
            });
            navigate("/login");
    };

       const handleErrorFunction = (res) => {
        setConf({
            msg: 'Invalid Credential!',
            variant: 'error',
        });
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setformValue((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <Container fluid>
            <Row
                className="bc-F2F3F6 d-flex justify-content-center align-items-center"
                style={{ height: '100vh',overflow:'auto'}}
            >
                <Col xs={12} md={12} lg={6} xxl={5} className="m-auto">
                    <Row className="p-5 m-2 bc-FFFFFF">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h2 className="fc-2C2C2C fs-32 fw-400  p-0 m-0">
                                    {"SignUp"}
                                </h2>
                                <p className="fc-6B788E fs-16 fw-400  p-0 m-0 mt-2 pt-1">
                                    {"Please enter your details to sign up"}
                                </p>
                            </div>
                            <img src={MusicLogo} alt="logo" style={{ height: '60px', width: '60px' }} />
                        </div>

                        <Col xs={12} md={12} className="mt-4 pt-3">
                            <LabelWithInput
                                label={"E-mail Address"}
                                placeholder={'E-mail Address'}
                                name="email"
                                type="text"
                                value={formValue?.email}
                                onChange={handleInputChange}
                                errorText={
                                    isError && isError.email.error && isError.email.errorMessage
                                }
                            />
                        </Col>

                        <Col xs={12} md={12} className="mt-3">
                            <LabelWithInput
                                label={"Password"}
                                placeholder={'Password'}
                                name="password"
                                value={formValue?.password}
                                type={isPassVisible ? 'text' : 'password'}
                                onChange={handleInputChange}
                                InputProps={{
                                    endAdornment: (
                                        <>
                                            {!isPassVisible ? (
                                                <VisibilityOutlinedIcon
                                                    sx={{ cursor: 'pointer', color: '#ABABAB' }}
                                                    onClick={() => setIsPassVisible(!isPassVisible)}
                                                />
                                            ) : (
                                                <VisibilityOffOutlinedIcon
                                                    sx={{ cursor: 'pointer', color: '#ABABAB' }}
                                                    onClick={() => setIsPassVisible(!isPassVisible)}
                                                />
                                            )}
                                        </>
                                    ),
                                }}
                                errorText={
                                    isError &&
                                    isError.password.error &&
                                    isError.password.errorMessage
                                }
                            />
                        </Col>

                        <Col xs={12} md={12} className="mt-3">
                            <LabelWithInput
                                label={"Confirm Password"}
                                placeholder={'Confirm Password'}
                                name="confirmPassword"
                                value={formValue?.confirmPassword}
                                type={isConfirmPassVisible ? 'text' : 'password'}
                                onChange={handleInputChange}
                                InputProps={{
                                    endAdornment: (
                                        <>
                                            {!isConfirmPassVisible ? (
                                                <VisibilityOutlinedIcon
                                                    sx={{ cursor: 'pointer', color: '#ABABAB' }}
                                                    onClick={() => setIsConfirmPassVisible(!isConfirmPassVisible)}
                                                />
                                            ) : (
                                                <VisibilityOffOutlinedIcon
                                                    sx={{ cursor: 'pointer', color: '#ABABAB' }}
                                                    onClick={() => setIsConfirmPassVisible(!isConfirmPassVisible)}
                                                />
                                            )}
                                        </>
                                    ),
                                }}
                                errorText={
                                    isError &&
                                    isError.confirmPassword.error &&
                                    isError.confirmPassword.errorMessage
                                }
                            />
                        </Col>

                        <Col
                            xs={12}
                            md={12}
                            className="d-flex justify-content-end mt-3 pt-1"
                        >
                            <p
                                className="fc-292D32 fs-20 fw-400 m-0 p-0 text-decoration-underline" style={{ cursor: 'pointer' }}
                                onClick={handleSignIn}
                            >
                                {"sign in"}
                            </p>
                        </Col>

                        <Col xs={12} md={12} className="mt-4 pt-1">
                            <ReusableButton
                                fullWidth={true}
                                variant="contained"
                                color="#F5F5F5"
                                fontSize="18px"
                                fontWeight="400"
                                padding="12px"
                                bgColor="#292D32"
                                fontFamily="Akkurat"
                                endIcon={
                                    loginLoader && (
                                        <CircularProgress
                                            style={{
                                                color: 'white',
                                                width: '20px',
                                                height: '20px',
                                            }}
                                        />
                                    )
                                }
                                onClick={() => handleSubmit()}
                            >
                                {"SignUp"}
                            </ReusableButton>
                        </Col>
                    </Row>
                </Col>
            </Row>
        </Container>
    );
};

export default SignUp;
