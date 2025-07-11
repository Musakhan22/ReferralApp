import { useFocusEffect, useIsFocused } from '@react-navigation/native';
import React, { Fragment, useCallback, useEffect, useState } from 'react';
import {
  FlatList,
  Image,
  SafeAreaView,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import {
  AppHeader,
  CReceivedRefCard,
  Input,
  NothingToDisplay,
  TagsCard
} from '../../../../../components';
import { getCompanyReferralRequest } from '../../../../../redux/actions/referral-actions/referral-actions';
import {
  EXPAND_COMPANY_REFERRAL,
  REFER_DETAILS_TAG
} from '../../../../../redux/actions/types';
import { appIcons } from '../../../../../shared/exporter';
import { default_img } from '../../../../../shared/utilities/constant';
import styles from './styles';

const CProfile = ({navigation}) => {
  const {tags} = useSelector(state => state.refer);
  const {companyReferral} = useSelector(state => state.referrals);
  const {userInfo, token, profile_image} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const [name, setName] = useState(userInfo?.name);
  const [phone, setPhone] = useState(userInfo?.phone_number);
  const [email, setEmail] = useState(userInfo?.email);
  const [industry, setIndustry] = useState(userInfo?.industry?.name);
  const [address, setAddress] = useState(userInfo?.address);
  const [website, setWebsite] = useState(userInfo?.website);
  const [selected, setSelected] = useState('Details');
  const [loading, setLoading] = useState(false);

  useFocusEffect(
    useCallback(() => {
      getReferralsList();
    }, [navigation]),
  );

  useEffect(() => {
    setName(userInfo?.name);
    setPhone(userInfo?.phone_number);
    setEmail(userInfo?.email);
    setIndustry(userInfo?.industry?.name);
    setAddress(userInfo?.address);
    setWebsite(userInfo?.website);
  }, [isFocused, userInfo]);

  const getReferralsList = () => {
    setLoading(true);

    const data = new FormData();
    if (userInfo) {
      data.append('id', userInfo?.id);

      // data.append('type', 'company');

      const cbSuccess = res => {
        setLoading(false);
      };

      const cbFailure = mes => {
        setLoading(false);
      };
      if (userType) {
        dispatch(getCompanyReferralRequest(data, token, cbSuccess, cbFailure));
      }
    }
  };

  const tagSelected = item => {
    setSelected(item?.title);
    dispatch({
      type: REFER_DETAILS_TAG,
      payload: item,
    });
  };

  const itemPressed = item => {
    dispatch({
      type: EXPAND_COMPANY_REFERRAL,
      payload: item,
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        onPressBack={() => navigation.goBack()}
        leftIcon={appIcons.backArrow}
        containerStyle={styles.containerStyle}
      />
      <KeyboardAwareScrollView
        style={{flex: 1}}
        enableOnAndroid
        enableAutomaticScroll
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}>
        <View style={styles.ImageView}>
          <Image
            source={{
              uri: !!profile_image ? profile_image : default_img,
            }}
            style={styles.imageStyle}
          />
          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('EditCProfile')}>
            <Image source={appIcons.editIcon} style={styles.iconStyle} />
          </TouchableOpacity>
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
              placeholder={'Company Name'}
              labelStyle={styles.labelStyle}
              value={name}
              onChangeText={txt => setPhone(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <Input
              label={'Industry'}
              placeholder={'Industry'}
              labelStyle={styles.labelStyle}
              value={industry}
              onChangeText={txt => setIndustry(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />

            <Input
              label={'Company Website'}
              placeholder={'Company Website'}
              labelStyle={styles.labelStyle}
              value={website}
              onChangeText={txt => setWebsite(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />

            <Input
              label={'Company Address'}
              placeholder={'Company Address'}
              labelStyle={styles.labelStyle}
              value={address}
              onChangeText={txt => setAddress(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
              multiline={true}
            />

            <Input
              label={'Company Phone Number'}
              placeholder={'Company Phone Number'}
              labelStyle={styles.labelStyle}
              value={phone}
              onChangeText={txt => setPhone(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <Input
              label={'Company Email'}
              placeholder={'Company Email'}
              labelStyle={styles.labelStyle}
              value={email}
              onChangeText={txt => setEmail(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
          </Fragment>
        ) : null}

        {selected === 'Bio' ? (
          !!userInfo?.description ? (
            <View style={styles.bioTextView}>
              <Text style={styles.bioText}>{userInfo.description}</Text>
            </View>
          ) : (
            <NothingToDisplay tagLine={'Nothing to Display'} />
          )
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
                  onPressIcon={() => itemPressed(item)}
                />
              )}
            />
          ) : (
            <NothingToDisplay tagLine={'Nothing to Display'} />
          )
        ) : null}
      </KeyboardAwareScrollView>
    </SafeAreaView>
  );
};
export default CProfile;
