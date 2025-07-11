import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native';
import { useDispatch } from 'react-redux';
import {
  AppButton,
  AppHeader,
  CountryPickerInput,
  Input,
} from '../../../../components';
import { appIcons, HP } from '../../../../shared/exporter';
import styles from './styles';

const AddContact = props => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('1');

  const sendReferral = () => {
    if (name && phone && code) {
      props.navigation.navigate('ReferPartner', {
        item: {
          id: 1,
          name: name,
          phoneNumber: '+' + code + phone?.replace(/[^a-zA-Z0-9]/g, ''),
          initials: name.charAt(0).toUpperCase(),
          image: '',
        },
      });
    } else {
      if (!code) {
        alert('Please select country code to proceed.');
      } else {
        alert('Please enter all the fields');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Refer A Service'}
        leftIcon
        titleIcon={appIcons.shareWithPerson}
        onPressBack={() => props.navigation.goBack()}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />
      <Input
        value={name}
        onChangeText={txt => setName(txt)}
        placeholder={'Enter the roofer name'}
        inputContainerStyle={[styles.inputContainerStyle, { marginTop: HP('5') }]}
        containerStyle={styles.containerStyle}
      />

      <CountryPickerInput
        placeholder={'Enter Phone Number'}
        countryKey={code => setCode(code)}
        keyboardType={'phone-pad'}
        value={phone}
        onChangeText={txt => setPhone(txt)}
        mainContainerStyle={styles.countryCodeCountry}
      />
      <AppButton
        title={'Send Referral'}
        buttonStyle={styles.buttonStyle}
        onPress={() => sendReferral()}
      />
    </SafeAreaView>
  );
};

export default AddContact;
