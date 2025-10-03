const EmailValidation = (value) => {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/i;
    return regex.test(value);
};

const PasswordValidation = (value) => {
    const regex =
        /^(?=.*[0-9])(?=.*[!@#$%^&*£])(?=.*[a-z])(?=.*[A-Z])[a-zA-Z0-9!@#$%^&*£]{8,16}$/;
    return regex.test(value);
};

// const PasswordValidation = (value) => {
//     const regex =
//         /^.{6,16}$/;
//     return regex.test(value);
// };

const checkValidation = (value) => {
    const formError = {
        submit: true,
        email: {
            error: false,
            errorMessage: "field is required!",
        },
        password: {
            error: false,
            errorMessage: "field is required!",
        },
        confirmPassword: {
            error: false,
            errorMessage: "field is required!",
        },
        name: {
            error: false,
            errorMessage: "field is required!",
        }
    };

    const emptyKeys = [];

    for (let key in value) {
        emptyKeys.push(key);
    }

    for (let i = 0; i < emptyKeys.length; i++) {
        if (!value[emptyKeys[i]]) {
            formError[emptyKeys[i]].error = true;
            formError.submit = false;
        }

        if (
            value[emptyKeys[i]] &&
            emptyKeys[i] === 'email' &&
            !EmailValidation(value[emptyKeys[i]])
        ) {
            formError[emptyKeys[i]].error = true;
            formError.submit = false;
            formError[emptyKeys[i]].errorMessage =
                "Please Enter Valid Email!"
                ;
        }

        if (
            value[emptyKeys[i]] &&
            emptyKeys[i] === 'password' &&
            !PasswordValidation(value[emptyKeys[i]])
        ) {
            formError[emptyKeys[i]].error = true;
            formError.submit = false;
            formError[emptyKeys[i]].errorMessage =
                '8–16 chars, 1 upper, 1 lower, 1 number, 1 special';
            // formError[emptyKeys[i]].errorMessage =
            //     '8–16 chars';
        }

        if (
            value[emptyKeys[i]] &&
            emptyKeys[i] === 'confirmPassword' &&
            !(value?.[emptyKeys[1]] === value?.[emptyKeys[2]])
        ) {
            formError[emptyKeys[i]].error = true;
            formError.submit = false;
            formError[emptyKeys[i]].errorMessage =
                'Password & Confirm Password Should be Same';
        }
    }
    return formError;
};

export default checkValidation;

