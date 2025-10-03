import React, { useContext } from 'react';
import styled from 'styled-components';
import FormControl from '@mui/material/FormControl';
import TextField from '@mui/material/TextField';
import MenuItem from '@mui/material/MenuItem';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const WrapperTextField = styled(TextField)`
  width: 100%;
  margin-top: ${(props) =>
    props.marginLabelTop ? `${props.marginLabelTop}px` : '20px !important'};

  label {
    width: 100%;
  }
  .MuiInputLabel-root {
    font-size: 14px;
    line-height: 24px;
    font-weight: 400;
    transform: none;
    color: #292d32;
    font-family: ${(props) =>
      props.labelFontFamily ? props.labelFontFamily : 'Akkurat_Bold'};
    top: -5px;
    width: 100%;
  }

  .MuiInputLabel-root.Mui-focused {
    color: #1e1e1e;
  }

  .MuiInputLabel-asterisk {
    color: red !important;
  }

  .MuiInput-root {
    border: 1px solid ${(props) => (props.errorText ? '#EE3232' : '#DDDDDD')};
    border-radius: 0px;
    height: ${(props) =>
      props.height ? props.height + 'px' : '50px !important'};
    padding: 15px;
    color: #ababab;
    margin-top: ${(props) =>
      props.marginTop ? props.marginTop + 'px' : '25px'};
    font-family: Akkurat;
    font-size: 16px;
    font-weight: 400;
    line-height: 16px;

    &:before {
      border: none !important;
    }
    &:after {
      border: none !important;
    }

    .MuiSelect-select {
      background: none !important;
    }

    .MuiSelect-nativeInput {
      padding: ${(props) => props.inputPadding};
      color: #1e1e1e;
      opacity: 1;
      border: none;
      font-weight: 400;
      height: 45px !important;
      bottom: 1px;
      font-family: Akkurat;
      line-height: 16px;
      border-radius: 0px;

      &::placeholder {
        color: #a2a2a2;
        font-size: 16px;
        font-weight: 400;
      }
    }

    .MuiSvgIcon-root {
      position: ${(props) => (props.locale === 'en' ? 'unset' : 'relative')};
      margin-left: ${(props) => (props.locale === 'en' ? '' : '16px')};
      margin-top: ${(props) => (props.locale === 'en' ? '' : '-16px')};
      border: 1px solid ${(props) => props.theme.darkArrow};
      border-width: 0 2px 2px 0;
      display: inline-block;
      transform: rotate(45deg);
      -webkit-transform: rotate(45deg);
      padding: 3px;
      font-size: 16px;
      right: 15px;
      top: calc(50% - 0.1em);
      color: #1e1e1e;
      // width: 12px;
      // height: 12px;
      width: 7.4px;
      height: 7.4px;
    }

    .MuiSvgIcon-root.MuiSelect-iconOpen {
      transform: rotate(-135deg);
      -webkit-transform: rotate(-135deg);
      top: calc(50% - 0em);
    }
  }

  .MuiInput-root.Mui-focused {
    border: 1px solid #000000;
    color: #ababab !important;

    .MuiInput-input {
      color: green;
    }

    &:before {
      border: none !important;
    }
    &:after {
      border: none !important;
      direction: rtl;
    }
  }
`;

const StyledMenuItem = styled(MenuItem)`
  &:hover {
    background-color: #fff2f8 !important;
    color: #911e59 !important;
  }
`;

const WrapperErrorDiv = styled.div`
  font-size: 16px;
  color: #ee3232;
  line-height: 24px;
  font-weight: 400;
  font-family: Akkurat;
  margin-top: 5px;
  position: absolute;
  bottom: -30px;
`;

function SelectInput({ containerProps, ...props }) {
  return (
    <FormControl fullWidth>
      <WrapperTextField
        select
        id="standard-required"
        variant="standard"
        fullWidth={true}
        InputLabelProps={{
          shrink: true,
        }}
        {...props}
      >
        {props?.data?.length > 0 &&
          props?.data.map((k, i) => (
            <StyledMenuItem
              onClick={(e) => props?.getValue && props?.getValue(e, k)}
              value={k}
            >
              {k?.name?.name_en ||
                k?.name ||
                k?.searched_business_name_en ||
                k?.label ||
                k?.specialist_name_en}
            </StyledMenuItem>
          ))}
      </WrapperTextField>

      {props.errorText && (
        <WrapperErrorDiv>
          {/* <ErrorOutlineIcon /> {props.errorText} */}
          {props.errorText}
        </WrapperErrorDiv>
      )}
    </FormControl>
  );
}

SelectInput.defaultProps = {
  height: 50,
  inputPadding: '14px',
};

export default SelectInput;
