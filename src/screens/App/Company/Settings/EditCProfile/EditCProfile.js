import React, { Fragment, useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  Platform,
  SafeAreaView,
  Text,
  View,
} from 'react-native';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppButton,
  AppHeader,
  CReceivedRefCard,
  IconButton,
  ImagePickerModal,
  Input,
  NothingToDisplay,
  TagsCard,
} from '../../../../../components';
import { updateCompanyDetailsRequest } from '../../../../../redux/actions';
import { REFER_DETAILS_TAG } from '../../../../../redux/actions/types';
import { appIcons } from '../../../../../shared/exporter';
import {
  default_img,
  image_options,
} from '../../../../../shared/utilities/constant';
import styles from './styles';

const EditCProfile = ({navigation}) => {
  const {tags} = useSelector(state => state.refer);
  const {companyReferral} = useSelector(state => state.referrals);
  const {userInfo, token, profile_image} = useSelector(state => state.auth);
  const dispatch = useDispatch();

  const [name, setName] = useState(userInfo?.name);
  const [address, setAddress] = useState(userInfo?.address);
  const [website, setWebsite] = useState(userInfo?.website);
  const [description, setDescription] = useState(userInfo?.description);
  const [selected, setSelected] = useState('Details');
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [image, setImage] = useState(false);

  const tagSelected = item => {
    setSelected(item?.title);
    dispatch({
      type: REFER_DETAILS_TAG,
      payload: item,
    });
  };

  const itemPressed = item => {
    // dispatch({
    //   type: EXPAND_REFERRAL,
    //   payload: item,
    // });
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
              alert('Unable to open Camera');
            }
          }
        });
      } catch (error) {}
    }, 400);
  };

  const updateProfile = () => {
    let urlReg =
      /(http(s)?:\/\/.)?(www\.)?[-a-zA-Z0-9@:%._\+~#=]{2,256}\.[a-z]{2,6}\b([-a-zA-Z0-9@:%_\+.~#?&//=]*)/g;
    if (name && website && address) {
      if (!urlReg.test(website)) {
        Alert.alert('Alert', 'Please Enter Valid Website Url');
        return;
      }
      setLoading(true);

      const data = new FormData();
      data.append('company[name]', name);
      data.append('company[website]', website);
      data.append('company[address]', address);
      // data.append('company[description]', description);
      if (!!image) {
        data.append('company[image]', {
          name: image.fileName,
          type: image.type,
          uri:
            Platform.OS === 'ios'
              ? image.uri.replace('file://', '')
              : image.uri,
        });
      }

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
          // navigation.navigate('CSettings');
          navigation.pop();
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      dispatch(updateCompanyDetailsRequest(data, token, cbSuccess, cbFailure));
    } else {
      if (!description) {
        alert('Please enter description');
      } else {
        alert('Please enter all the fields.');
      }
    }
  };

  const updateDescription = () => {
    if (description) {
      setLoading(true);

      const data = new FormData();
      data.append('company[description]', description);

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
          navigation.pop();
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      dispatch(updateCompanyDetailsRequest(data, token, cbSuccess, cbFailure));
    } else {
      if (!description) {
        alert('Please enter description');
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        onPressBack={() => navigation.goBack()}
        leftIcon={appIcons.backArrow}
        containerStyle={styles.containerStyle}
      />
      <KeyboardAwareScrollView
        // style={{flex: 1}}
        enableOnAndroid
        enableAutomaticScroll
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.imageView}>
          <Image
            source={{
              uri: !!image
                ? image.uri
                : !!profile_image
                ? profile_image
                : default_img,
            }}
            style={styles.imageStyle}
          />
          <IconButton
            icon={appIcons.cameraIcon}
            iconStyle={styles.iconStyle}
            buttonStyle={styles.cameraBtn}
            onPress={() => setShow(true)}
            disabled={loading}
          />
        </View>
        <Text style={styles.nameText}>{userInfo?.name}</Text>
        {userInfo?.industry?.name && (
          <Text style={styles.professionTxt}>
            {userInfo?.industry?.name || ''}
          </Text>
        )}
        <FlatList
          data={tags}
          numColumns={3}
          contentContainerStyle={styles.flatListStyle}
          keyExtractor={(item, index) => item + index.toString()}
          renderItem={({item, index}) => (
            <TagsCard
              item={item}
              isIcon
              containerStyle={
                item?.selected === true
                  ? styles.tagContainerSelected
                  : styles.tagContainer
              }
              textStyle={styles.tagTxt}
              onPress={() => tagSelected(item)}
            />
          )}
        />
        {selected === 'Details' ? (
          <Fragment>
            <Text style={styles.heading}>Details</Text>
            <Input
              label={'Company Name'}
              placeholder={'Enter Company Name'}
              labelStyle={styles.labelStyle}
              value={name}
              onChangeText={txt => setName(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={!loading}
            />

            <Input
              label={'Company Website'}
              placeholder={'Enter Company Website'}
              labelStyle={styles.labelStyle}
              value={website}
              onChangeText={txt => setWebsite(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={!loading}
            />

            <Input
              label={'Company Address'}
              placeholder={'Enter Company Address'}
              labelStyle={styles.labelStyle}
              value={address}
              onChangeText={txt => setAddress(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={!loading}
              multiline={true}
            />

            <AppButton
              title={'Update'}
              buttonStyle={styles.buttonStyle}
              onPress={() => updateProfile()}
              titleStyle={styles.titleStyle}
              loading={loading}
              disabled={loading}
            />
          </Fragment>
        ) : null}

        {selected === 'Bio' ? (
          <View style={styles.desView}>
            <View style={styles.bioTextView}>
              {/* <Text style={styles.bioText}>{userInfo.description}</Text> */}
              <Input
                // label={'Description'}
                placeholder={'Enter Description'}
                labelStyle={styles.labelStyle}
                value={description}
                onChangeText={txt => setDescription(txt)}
                containerStyle={styles.inputContainer}
                inputContainerStyle={[
                  styles.inputContainerStyle,
                  {borderBottomWidth: 0},
                ]}
                inputStyle={styles.inputStyle}
                editable={!loading}
                multiline={true}
              />
            </View>
            <AppButton
              title={'Update'}
              buttonStyle={styles.desButtonStyle}
              onPress={() => updateDescription()}
              titleStyle={styles.titleStyle}
              loading={loading}
              disabled={loading}
            />
          </View>
        ) : null}

        {selected === 'Referrals' ? (
          companyReferral?.length > 0 ? (
            <FlatList
              data={companyReferral}
              contentContainerStyle={styles.flatlistContainer}
              key={(item, index) => item + index.toString()}
              renderItem={({item, index}) => (
                <CReceivedRefCard
                  item={item}
                  index={index}
                  // onPressIcon={() => itemPressed(item)}
                />
              )}
            />
          ) : (
            <NothingToDisplay tagLine={'Nothing to Display'} />
          )
        ) : null}
      </KeyboardAwareScrollView>
      <ImagePickerModal
        show={show}
        onPressHide={() => setShow(false)}
        onPressCamera={() => showCamera()}
        onPressGallery={() => showGallery()}
      />
    </SafeAreaView>
  );
};
export default EditCProfile;
