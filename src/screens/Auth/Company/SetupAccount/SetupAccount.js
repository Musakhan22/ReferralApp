import { useFocusEffect, useRoute } from '@react-navigation/native';
import React, { useCallback, useState } from 'react';
import {
  Image,
  SafeAreaView,
  Text,
  View
} from 'react-native';
import { Dropdown } from 'react-native-element-dropdown';
import { Icon } from 'react-native-elements';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppButton,
  AuthHeader,
  Input
} from '../../../../components';
import {
  getIndustryListRequest,
  signupCompanyRequest,
  updateCompanyDetailsRequest,
} from '../../../../redux/actions';
import { COMPANY_SIGNUP_INF0 } from '../../../../redux/actions/types';
import { appIcons, colors, family } from '../../../../shared/exporter';
import {
  serviceAreas
} from '../../../../shared/utilities/constant';
import { CSignupValidation_Phase2 } from '../../../../shared/utilities/validations';
import styles from './styles';

const SetupAccount = ({ navigation }) => {
  const [company, setCompany] = useState();
  const [website, setWebsite] = useState();
  const [address, setAddress] = useState();
  const [value, setValue] = useState(null);
  const [area, setArea] = useState(null);
  const [loading, setLoading] = useState(false);

  const { companyInfo, token } = useSelector(state => state.auth);
  const { industry } = useSelector(state => state.refer);
  const { userType } = useSelector(state => state.userType);

  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      getProfessionsList();
    }, []),
  );

  const getProfessionsList = () => {
    try {
      const cbSuccess = res => { };

      const cbFailure = mes => { };

      dispatch(getIndustryListRequest(userType, token, cbSuccess, cbFailure));
    } catch (e) {
      alert('catch', e.toString());
    }
  };

  const clearAll = () => {
    setAddress(null);
    setArea(null);
    setValue(null);
    setWebsite(null);
    setCompany(null);
  };

  const createCompanyAccount = () => {
    const isValid = CSignupValidation_Phase2(
      value,
      company,
      website,
      address,
      area,
    );
    if (isValid?.success) {
      setLoading(true);
      const data = new FormData();

      // data.append('company[email]', companyInfo?.email);
      // data.append('company[password]', companyInfo?.password);
      // data.append('company[phone_number]', companyInfo?.phone);
      data.append('company[name]', company);
      data.append('company[address]', address);
      data.append('company[website]', website);
      data.append('company[service_area]', serviceAreas[0]?.label);
      data.append('company[industry_id]', value?.id);

      const cbSuccess = res => {
        setLoading(false);

        // if (res?.message === 'Signed up successfully.') {
        dispatch({ type: COMPANY_SIGNUP_INF0, payload: null });
        clearAll();
        navigation.navigate('VerifyAccount');
        // } else {
        //   if (res?.message?.length === 2) {
        //     alert(res?.message[0] + '.' + res?.message[1]);
        //   } else {
        //     alert(res?.message[0]);
        //   }
        // }
      };

      const cbFailure = mes => {
        setLoading(false);
        if (mes?.response?.status === 422) {
          alert('Invalid Phone Number');
        } else if (mes?.response?.status === 500) {
          alert('Unable to process your request. Please try again!');
        } else {
          alert(mes?.message);
        }
      };

      dispatch(updateCompanyDetailsRequest(data, companyInfo?.token, cbSuccess, cbFailure));
    } else {
      alert(isValid?.message);
    }
  };

  const renderItem = item => {
    return (
      <View style={styles.itemStyle}>
        <Text style={styles.textItemStyle}>{item.name || item?.label}</Text>
      </View>
    );
  };

  const Label = ({ title }) => {
    return (
      <Text style={styles.labelStyle}>
        {title}
        <Text style={{ color: 'red' }}>*</Text>
      </Text>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <AuthHeader
        title={'Setup Account'}
        withRightIcon
        containerStyle={styles.headerStyle}
        onPressClose={() => navigation.goBack()}
      />

      <KeyboardAwareScrollView
        enableOnAndroid
        contentContainerStyle={styles.scrollViewStyle}
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}>
        <Label title={'Select Industry'} />
        <Dropdown
          data={industry || []}
          placeholder={'Select Industry'}
          placeholderStyle={styles.textItemStyle}
          selectedTextStyle={styles.selectTxt}
          value={value?.name}
          onChange={value => {
            setValue(value);
          }}
          valueField="name"
          labelField="name"
          renderRightIcon={() => (
            <Icon
              type="antdesign"
              name="caretdown"
              size={10}
              color={colors.black}
            />
          )}
          style={styles.dropStyle}
          fontFamily={family.Poppins_Regular}
          renderItem={item => renderItem(item)}
        />

        <Label title={'Company Name'} />
        <Input
          value={company}
          onChangeText={txt => setCompany(txt)}
          placeholder={'Enter Your Company Name'}
          inputContainerStyle={styles.inputContainerStyle}
          leftIcon={
            <Image
              source={appIcons.companyFilledIcon}
              style={styles.iconStyle}
            />
          }
        />

        <Label title={'Company Website'} />
        <Input
          value={website}
          onChangeText={txt => setWebsite(txt)}
          placeholder={'Link to Your Website'}
          inputContainerStyle={styles.inputContainerStyle}
          leftIcon={
            <Image source={appIcons.websiteIcon} style={styles.iconStyle} />
          }
        />

        <Label title={'Company Address'} />
        <Input
          value={address}
          onChangeText={txt => setAddress(txt)}
          placeholder={'Company Address'}
          inputContainerStyle={styles.inputContainerStyle}
          leftIcon={
            <Image source={appIcons.addressIcon} style={styles.iconStyle} />
          }
        />

        <Text style={styles.labelStyle}>Service Area</Text>
        <Dropdown
          data={serviceAreas}
          placeholder={'Select Service Area'}
          placeholderStyle={styles.textItemStyle}
          selectedTextStyle={styles.selectTxt}
          value={area}
          onChange={value => setArea(value?.label)}
          valueField="label"
          labelField="label"
          renderRightIcon={() => (
            <Icon
              type="antdesign"
              name="caretdown"
              size={10}
              color={colors.black}
            />
          )}
          style={styles.dropStyle}
          fontFamily={family.Poppins_Regular}
          renderItem={item => renderItem(item)}
        />

        <AppButton
          title={'Complete Setup'}
          buttonStyle={styles.btnStyle}
          titleStyle={styles.appBtnTitle}
          onPress={() => createCompanyAccount()}
          loading={loading}
          disabled={loading}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default SetupAccount;
