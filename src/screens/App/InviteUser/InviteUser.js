import React, { useEffect, useState } from 'react';
import { View, Text, SafeAreaView, ScrollView } from 'react-native';
import { Divider } from 'react-native-elements';
import {
  AppButton,
  AppHeader,
  CountryPickerInput,
  Input,
  ReferralModal,
} from '../../../components';
import { appIcons, colors } from '../../../shared/exporter';
import { App_Name } from '../../../shared/utilities/constant';
import styles from './styles';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import { sendInviteRequest } from '../../../redux/actions';

const InviteUser = ({ navigation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [title, setTitle] = useState('');
  const [code, setCode] = useState('1');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const { token } = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const sendInvite = () => {
    try {
      if (phone && name && title && code) {
        setLoading(true);
        const data = new FormData();
        data.append('name', name);
        data.append('phone_number', '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''));
        data.append('title', title);

        const cbSuccess = res => {
          if (res?.message !== 'Invite sent successfully') {
            alert(res?.message);
            setLoading(false);
          } else {
            setCode('1');
            setName('');
            setPhone('');
            setTitle('');
            setTimeout(() => {
              setLoading(false);
              setShow(true);
            }, 1000);
          }
        };
        const cbFailure = mes => {
          setLoading(false);
        };

        dispatch(sendInviteRequest(data, token, cbSuccess, cbFailure));
      } else {
        if (!code) {
          alert('Please select country code to proceed.');
        } else {
          alert('Please enter all the fields.');
        }
      }
    } catch (error) {
      setLoading(false);
      alert('Unable to prcoess your request. Please try again later.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        isAppName
        rightIcon={appIcons.menuIcon}
        containerStyle={styles.contentContainerStyle}
        onPressMenu={() => navigation.openDrawer()}
        leftIcon
        onPressBack={() => navigation.replace('App')}
        contentContainerStyle={styles.contentStyle}
      />
      <KeyboardAwareScrollView
        enableOnAndroid
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.heading}>Who do you want to invite?</Text>
        <Text style={styles.subHeading}>
          To invite a team member, please fill in {'\n'}the information below.
        </Text>
        <Input
          placeholder={'Invite Title'}
          containerStyle={styles.containerStyle}
          inputContainerStyle={styles.inputContainerStyleTitle}
          inputStyle={styles.inviteTxt}
          value={title}
          onChangeText={txt => setTitle(txt)}
        />
        <Divider width={1} color={colors.g13} style={styles.dividerStyle} />
        <Input
          placeholder={'Enter Name'}
          label={'Enter Name'}
          labelStyle={styles.labelStyle}
          containerStyle={styles.containerStyle}
          inputContainerStyle={styles.inputContainerStyle}
          inputStyle={styles.inputStyle}
          value={name}
          onChangeText={txt => setName(txt)}
        />

        <CountryPickerInput
          placeholder={'Enter Phone no'}
          label={'Enter Phone no'}
          labelStyle={styles.labelStyle}
          countryKey={code => setCode(code)}
          keyboardType={'phone-pad'}
          value={phone}
          onChangeText={txt => setPhone(txt)}
        />

        <Text style={styles.alertTxt}>
          Phone number should match with the already registered number.
        </Text>

        <AppButton
          title={'Send Invite'}
          buttonStyle={styles.buttonStyle}
          onPress={() => sendInvite()}
          loading={loading}
          disabled={loading}
        />
      </KeyboardAwareScrollView>
      <ReferralModal
        show={show}
        isInvite
        onPressHide={() => {
          setShow(false);
          navigation.navigate('App');
        }}
      />
    </SafeAreaView>
  );
};

export default InviteUser;
