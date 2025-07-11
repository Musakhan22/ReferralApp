import React, {Component, Fragment, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {AppButton, AppHeader, ReferralModal} from '../../../components';
import {createUserReferralRequest} from '../../../redux/actions';
import {appIcons, colorArray} from '../../../shared/exporter';
import styles from './styles';

const ReferPartner = props => {
  const {userType} = useSelector(state => state.userType);
  const {token} = useSelector(state => state.auth);
  const {selectedProfessional, selectedPartner} = useSelector(
    state => state.refer,
  );
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  let item = props?.route?.params?.item;

  let colorIndex = item?.id % 10;

  const onPressReferral = () => {
    if (item) {
      Alert.alert(
        'Confirm Referral',
        `Are you sure you want to connect\n${
        selectedPartner?.partner_name || selectedProfessional?.name || selectedProfessional?.partner_name
        } and ${item?.name} ?`,
        [
          {
            text: 'Cancel',
            onPress: () => {},
          },
          {
            text: 'Confirm',
            onPress: () => sendReferral(),
          },
        ],
      );
    } else {
      props?.navigation.navigate('Contacts', {isPartner: true});
    }
  };

  const sendReferral = () => {
    setLoading(true);
    const data = new FormData();

    data.append(
      'referrable_person_id',
      selectedPartner?.id || selectedProfessional?.partnered_id || selectedProfessional?.id,
    );
    data.append('contact_name', item?.name);
    data.append('contact_number', item?.phoneNumber?.replace(/[^a-zA-Z0-9+]/g, ''));
    if (
      selectedProfessional?.type === 'Company' ||
      selectedProfessional?.partnered_type === 'Company' ||
      selectedPartner?.partnered_type === 'Company'
    ) {
      data.append('type', 'company');
    } else {
      data.append('type', 'user');
    }

    const cbSucess = res => {         
      setLoading(false);
      if (!!res?.message) {
        alert(res?.message);
      } else if (res?.message === 'User is already referred') {
        alert(res?.message);
      } else {
        setShow(true);
      }
    };

    const cbFailure = mes => {      
      setLoading(false);
      if (mes?.response.status ==='500' || mes?.response.status === '404') {
        alert('Error while sending referral. Please Try Again...');
      } else if (mes?.response?.status === 422) {
        alert('Invalid Phone Number');
      } else {
        alert(mes?.message);
      }
    };

    dispatch(
      createUserReferralRequest(data, token, userType, cbSucess, cbFailure),
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Refer A Service'}
        leftIcon
        titleIcon={appIcons.shareWithPerson}
        onPressBack={() => props?.navigation.goBack()}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />
      <Text style={styles.txtStyle}>
        Who do you want to refer to{' '}
        <Text style={styles.coloredTxtStyle}>
          {selectedPartner?.partner_name || selectedProfessional?.name || selectedProfessional?.partner_name}
        </Text>
        ?
      </Text>

      {item &&
        (item?.image !== '' || null ? (
          <Fragment>
            <Image source={{uri: item?.image}} style={styles.initialsView} />
            <Text style={styles.nameTxt}>{item?.name}</Text>
          </Fragment>
        ) : (
          <Fragment>
            <View
              style={[
                styles.initialsView,
                {backgroundColor: colorArray[colorIndex]},
              ]}>
              <Text style={styles.initialTxt}>{item?.initials}</Text>
            </View>
            <Text style={styles.nameTxt}>{item?.name}</Text>
          </Fragment>
        ))}
      {!item && (
        <TouchableOpacity style={styles.subContainer} onPress={onPressReferral}>
          <Image
            source={appIcons.searchContactIcon}
            style={styles.imageStyle}
          />
          <Text style={styles.subTitleStyle}>Select from Contacts</Text>
        </TouchableOpacity>
      )}
      <AppButton
        title={'Send Referral'}
        buttonStyle={styles.btnStyle}
        titleStyle={styles.btnTxtStyle}
        disabled={loading}
        loading={loading}
        onPress={() => onPressReferral()}
      />
      <ReferralModal
        show={show}
        onPressHide={() => {
          setShow(false);
          props.navigation.replace('App');
          props.navigation.setParams({item: false});
        }}
      />
    </SafeAreaView>
  );
};

export default ReferPartner;
