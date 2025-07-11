import * as Yup from 'yup';
import { emailValidation } from './validation';


const validateEmail = email => {
    return Yup.string()
        .email()
        .matches(emailValidation, 'Invalid email address')
        .isValidSync(email);
};

export const signInFormValidation = Yup.object().shape({
    Email: Yup.string()
        .required('Email is invalid')
        .test('email', value => {
            return validateEmail(value);
        }),
    Password: Yup.string()
        .min(6, 'Password should be minimum 6 characters')
        .required('Password is required'),
});

export const signUpFormValidation = Yup.object().shape({
    Email: Yup.string()
        .required('Email is invalid')
        .test('email', value => {
            return validateEmail(value);
        }),
    Password: Yup.string()
        .min(6, 'Password should be minimum 6 characters')
        .required('Password is required'),
});