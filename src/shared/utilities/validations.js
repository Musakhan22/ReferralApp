export const loginValidation = (email, password) => {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (email === '' || email === null || password === '' || password === null) {
    return {
      success: false,
      message: 'Please Enter All Fields to Proceed',
    };
  } else if (password?.length < 6) {
    return {
      success: false,
      message: 'Please Enter Your 6 Digits Password',
    };
  } else if (!reg.test(email)) {
    return {
      success: false,
      message: 'Please Enter Valid Email',
    };
  } else {
    return {
      success: true,
      message: '',
    };
  }
};

export const repSignupValidation = (
  name,
  email,
  phoneNumber,
  password,
  terms,
  code,
) => {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (name === '' || email === '' || phoneNumber === '' || password === '') {
    return {
      success: false,
      message: 'Please Enter All Fields to Proceed',
    };
  } else if (!code) {
    return {
      success: false,
      message: 'Please Select Country Code',
    };
  } else if (password?.length < 6) {
    return {
      success: false,
      message: 'Please Enter Your 6 Digits Password',
    };
  } else if (!reg.test(email)) {
    return {
      success: false,
      message: 'Please Enter Valid Email',
    };
  } else if (terms === false || terms === null) {
    return {
      success: false,
      message: 'Please accept Terms and Privacy',
    };
  } else {
    return {
      success: true,
      message: '',
    };
  }
};

export const resetPasswordValidation = (password, cpassword) => {
  if (
    password === '' ||
    password === null ||
    cpassword === '' ||
    cpassword === null
  ) {
    return {
      success: false,
      message: 'Please Enter All Fields to Proceed',
    };
  } else if (password !== cpassword) {
    return {
      success: false,
      message: 'Password does not match',
    };
  } else if (password?.length < 6 || cpassword?.length < 6) {
    return {
      success: false,
      message: 'Please Enter minimum 6 Digits Password',
    };
  } else {
    return {
      success: true,
      message: '',
    };
  }
};

export const CSignupValidation_Phase1 = ({
  email,
  phoneNumber,
  password,
  terms,
  code,
}) => {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  if (email === '' || phoneNumber === '' || password === '') {
    return {
      success: false,
      message: 'Please Enter All Fields to Proceed',
    };
  } else if (!code) {
    return {
      success: false,
      message: 'Please Select Country Code',
    };
  } else if (!reg.test(email)) {
    return {
      success: false,
      message: 'Please Enter Valid Email Address',
    };
  } else if (password?.length < 6) {
    return {
      success: false,
      message: 'Please Enter Your 6 Digits Password',
    };
  } else if (!reg.test(email)) {
    return {
      success: false,
      message: 'Please Enter Valid Email',
    };
  } else if (terms === false || terms === null) {
    return {
      success: false,
      message: 'Please accept Terms and Privacy',
    };
  } else {
    return {
      success: true,
      message: '',
    };
  }
};

export const CSignupValidation_Phase2 = (
  industry,
  name,
  website,
  address,
  area,
) => {
  let reg = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
  let urlReg =
    /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g;

  if (industry === '' || name === '' || address === '' || area === '') {
    return {
      success: false,
      message: 'Please Enter All Fields to Proceed',
    };
  } else if (!urlReg.test(website)) {
    return {
      success: false,
      message: 'Please Enter Valid Website Url',
    };
  } else if (
    industry === null ||
    name === null ||
    address === null ||
    area === null
  ) {
    return {
      success: false,
      message: 'Please Enter All Fields to Proceed',
    };
  } else {
    return {
      success: true,
      message: '',
    };
  }
};
