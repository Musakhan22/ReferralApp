import React, {Component, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  ScrollView,
} from 'react-native';
import {useSelector} from 'react-redux';
import {AppHeader, Input} from '../../../../../components';
import {appIcons, HP} from '../../../../../shared/exporter';
import {default_img} from '../../../../../shared/utilities/constant';
import styles from './styles';
import {useIsFocused} from '@react-navigation/native';

const Profile = ({navigation}) => {
  const {profile_image, userInfo} = useSelector(state => state.auth);
  const isFocused = useIsFocused();
  const [name, setName] = useState(userInfo?.name);
  const [phone, setPhone] = useState(userInfo?.phone_number);
  const [email, setEmail] = useState(userInfo?.email);
  const [industry, setIndustry] = useState(userInfo?.industry?.name);
  const [description, setDescription] = useState(userInfo?.description);
  const [code, setCode] = useState('2100');

  useEffect(() => {
    if (isFocused && userInfo) {
      setName(userInfo.name || '');
      setPhone(userInfo.phone_number || '');
      setEmail(userInfo.email || '');
      setIndustry(userInfo.industry?.name || '');
      setDescription(userInfo.description || '');
    }
  }, [isFocused, userInfo]);

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Account Info'}
        leftIcon
        rightIcon={appIcons.editIcon}
        titleIcon={appIcons.informationIcon}
        contentContainerStyle={styles.headerContentContainer}
        ridhtIconButtonStyle={styles.headerRightIconButton}
        titleIconStyle={styles.headerTitleIcon}
        titleStyle={styles.headerTitle}
        onPressBack={() => navigation.goBack()}
        onPressMenu={() => navigation.navigate('EditProfile')}
      />

      <ScrollView showsVerticalScrollIndicator={false} style={{flex: 1}}>
        <View style={styles.imageContainer}>
          <View style={styles.imageView}>
            <Image
              source={{
                uri: !!profile_image ? profile_image : default_img,
              }}
              style={styles.imagestyle}
            />
          </View>

          <Text style={styles.fullNameStyle}>{userInfo?.name || 'User'}</Text>
        </View>
        <Input
          label={'Full Name'}
          value={name}
          placeholder={'Enter Full Name'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContinerStyle}
          inputStyle={styles.inputStyle}
          containerStyle={[styles.containerStyle, {marginTop: HP('2')}]}
          editable={false}
        />
        <Input
          value={phone}
          label={'Phone Number'}
          placeholder={'Enter Phone Number'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContinerStyle}
          inputStyle={styles.inputStyle}
          containerStyle={styles.containerStyle}
          editable={false}
        />
        <Input
          value={email}
          label={'Email Address'}
          placeholder={'Enter Email Address'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContinerStyle}
          inputStyle={styles.inputStyle}
          containerStyle={styles.containerStyle}
          editable={false}
        />
        <Input
          value={industry}
          label={'Industry'}
          placeholder={'Enter Industry'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContinerStyle}
          inputStyle={styles.inputStyle}
          containerStyle={styles.containerStyle}
          editable={false}
        />

        <Input
          value={description}
          label={'Description'}
          multiline={true}
          placeholder={'Enter Description'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContinerStyle}
          inputStyle={styles.inputStyle}
          containerStyle={styles.containerStyle}
          editable={false}
        />
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
