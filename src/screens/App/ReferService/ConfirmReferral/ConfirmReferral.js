import React, {useState} from 'react';
import {SafeAreaView, View, Text, Image} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AddPartnerCard,
  AppButton,
  AppHeader,
  Loader,
} from '../../../../components';
import {addToPartnersRequest} from '../../../../redux/actions';
import {appIcons} from '../../../../shared/exporter';
import {default_img} from '../../../../shared/utilities/constant';
import styles from './styles';

const ConfirmReferral = ({navigation}) => {
  const {userType} = useSelector(state => state.userType);
  const {token} = useSelector(state => state.auth);
  const {selectedProfessional} = useSelector(state => state.refer);
  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [value, setValue] = useState(selectedProfessional?.is_partner);

  const createPartner = values => {
    if (selectedProfessional?.is_partner) {
      alert(selectedProfessional?.name + ' is already your partner');
    } else {
      setLoading(true);

      const data = new FormData();
      data.append('partnered_id', selectedProfessional?.id);
      data.append(
        'partnered_type',
        selectedProfessional?.type === 'Rep' ? 'user' : 'company',
      );

      const cbSuccess = res => {
        setTimeout(() => {
          if (!!res?.message) {
            alert(res?.message);
          } else {
            alert(
              (selectedProfessional.type === 'Rep' ? 'User' : 'Company') +
                ' added to my partners',
            );
          }
          setValue(true);
          setLoading(false);
        }, 1000);
      };

      const cbFailure = mes => {
        setValue(false);
        setLoading(false);
      };

      dispatch(
        addToPartnersRequest(data, token, userType, cbSuccess, cbFailure),
      );
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <AppHeader
        title={'Refer A Service'}
        leftIcon
        titleIcon={appIcons.shareWithPerson}
        onPressBack={() => navigation.goBack()}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />
      <Text style={styles.txtStyle}>Confirm Referral</Text>
      <AddPartnerCard
        toggleValue={value}
        onValueChange={val => createPartner(val)}
        loading={loading}
      />
      <View style={styles.subContainer}>
        <Image
          source={{
            uri: !!selectedProfessional?.image
              ? selectedProfessional?.image
              : default_img,
          }}
          style={styles.imageStyle}
        />
        <Text style={styles.nameStyle}>
          {selectedProfessional?.name ||
            selectedProfessional?.partner_name ||
            'User'}
        </Text>
        <Text style={styles.typeStyle}>
          {selectedProfessional?.industry?.name || selectedProfessional?.partner_industry?.name}
        </Text>
      </View>
      <AppButton
        title={'Confirm'}
        buttonStyle={styles.btnStyle}
        titleStyle={styles.btnTxtStyle}
        onPress={() => {
          userType === 'Company'
            ? navigation.navigate('ContactOption')
            : navigation.navigate('ReferPartner');
        }}
      />
    </SafeAreaView>
  );
};

export default ConfirmReferral;
