import React, {Component, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Image,
  Platform,
} from 'react-native';
import {
  AppButton,
  AppHeader,
  IconButton,
  ImagePickerModal,
  Input,
} from '../../../../../components';
import {appIcons, HP} from '../../../../../shared/exporter';
import styles from './styles';
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view';
import {
  default_img,
  image_options,
} from '../../../../../shared/utilities/constant';
import {useDispatch, useSelector} from 'react-redux';
import {launchCamera, launchImageLibrary} from 'react-native-image-picker';
import {updateUserDetailsRequest} from '../../../../../redux/actions';
import {useNavigation} from '@react-navigation/native';

const EditProfile = () => {
  const navigation = useNavigation();
  const {profile_image, userInfo, token} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const [name, setName] = useState(userInfo?.name);
  const [phone, setPhone] = useState(userInfo?.phone_number);
  const [email, setEmail] = useState(userInfo?.email);
  const [industry, setIndustry] = useState(userInfo?.industry?.name);
  const [description, setDescription] = useState(userInfo?.description);
  const [code, setCode] = useState('1');
  const [show, setShow] = useState(false);
  const [image, setImage] = useState(false);
  const [loading, setLoading] = useState(false);

  const updateDetails = () => {
    if (name && description) {
      setLoading(true);

      const data = new FormData();
      data.append('user[name]', name);
      data.append('user[description]', description);
      if (!!image) {
        data.append('user[image]', {
          name: image.fileName,
          type: image.type,
          uri:
            Platform.OS === 'ios'
              ? image.uri.replace('file://', '')
              : image.uri,
        });
      }

      const cbSuccess = res => {
        setLoading(false);
        navigation.goBack();
      };

      const cbFailure = mes => {
        setLoading(false);
      };

      dispatch(updateUserDetailsRequest(data, token, cbSuccess, cbFailure));
    } else {
      if (!description) {
        alert('Please enter description');
      } else {
        alert('Please enter all the fields.');
      }
    }
  };

  //Handlers
  const showGallery = () => {
    setShow(false);
    setTimeout(() => {
      try {
        launchImageLibrary(image_options, response => {
          if (response.didCancel) {
          } else if (response.error) {
          } else if (response.customButton) {
          } else {
            setImage(response?.assets[0]);
          }
        });
      } catch (error) {}
    }, 400);
  };

  //Open Camera
  const showCamera = () => {
    setShow(false);
    setTimeout(() => {
      try {
        launchCamera(image_options, response => {
          if (response.didCancel) {
          } else if (response.error) {
          } else if (response.customButton) {
          } else {
            if (response.assets) {
              setImage(response?.assets[0]);
            } else {
            }
          }
        });
      } catch (error) {}
    }, 400);
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Edit Account Info'}
        leftIcon
        titleIcon={appIcons.informationIcon}
        contentContainerStyle={styles.headerContentContainer}
        titleIconStyle={styles.headerTitleIcon}
        titleStyle={styles.headerTitle}
        onPressBack={() => navigation.goBack()}
      />
      <KeyboardAwareScrollView
        style={{flex: 1}}
        enableOnAndroid
        contentContainerStyle={{flexGrow: 1}}
        enableAutomaticScroll
        showsVerticalScrollIndicator={false}>
        <View style={styles.imageContainer}>
          <View style={styles.imageView}>
            <Image
              source={{
                uri: !!image
                  ? image.uri
                  : !!profile_image
                  ? profile_image
                  : default_img,
              }}
              style={styles.imagestyle}
            />
          </View>
          <IconButton
            icon={appIcons.cameraIcon}
            iconStyle={styles.iconStyle}
            buttonStyle={styles.cameraBtn}
            onPress={() => setShow(true)}
            disabled={loading}
          />
          <Text style={styles.fullNameStyle}>{userInfo?.name || 'User'}</Text>
        </View>

        <Input
          label={'Full Name'}
          value={name}
          onChangeText={txt => setName(txt)}
          placeholder={'Enter Full Name'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContinerStyle}
          inputStyle={styles.inputStyle}
          containerStyle={[styles.containerStyle, {marginTop: HP('2')}]}
        />

        <Input
          label={'Description'}
          value={description}
          multiline={true}
          onChangeText={txt => setDescription(txt)}
          placeholder={'Enter Description'}
          labelStyle={styles.labelStyle}
          inputContainerStyle={styles.inputContinerStyle}
          inputStyle={styles.inputStyle}
          containerStyle={[styles.containerStyle, {marginTop: HP('2')}]}
        />

        <AppButton
          title={'Update'}
          buttonStyle={styles.buttonStyle}
          onPress={() => updateDetails()}
          loading={loading}
          disabled={loading}
        />
        <ImagePickerModal
          show={show}
          onPressHide={() => setShow(false)}
          onPressCamera={() => showCamera()}
          onPressGallery={() => showGallery()}
        />
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};

export default EditProfile;
