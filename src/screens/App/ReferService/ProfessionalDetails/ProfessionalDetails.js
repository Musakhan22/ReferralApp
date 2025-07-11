import {useFocusEffect} from '@react-navigation/native';
import React, {Fragment, useCallback, useState} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Image,
  ScrollView,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AppHeader,
  CReceivedRefCard,
  Input,
  Loader,
  NothingToDisplay,
  TagsCard,
  TeamActionsSheet,
} from '../../../../components';
import {
  getSelectedUserReferrals,
  removeFromTeamRequest,
  suspendUserRequest,
} from '../../../../redux/actions';
import {
  EXPAND_REFERRAL,
  REFER_DETAILS_TAG,
} from '../../../../redux/actions/types';
import {appIcons, colors} from '../../../../shared/exporter';
import {default_img} from '../../../../shared/utilities/constant';
import styles from './styles';

const ProfessionalDetails = ({navigation, route}) => {
  const {userType} = useSelector(state => state.userType);
  const {token} = useSelector(state => state.auth);
  const {tags, selectedProfessional, userReferrals} = useSelector(
    state => state.refer,
  );
  const dispatch = useDispatch();
  let teamflow = route?.params?.isTeam;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [industry, setIndustry] = useState('');
  const [selectedTag, setSelectedTag] = useState('Details');
  const [loading, setLoading] = useState(false);
  const [show, setShow] = useState(false);

  useFocusEffect(
    useCallback(() => {
      setName(
        selectedProfessional?.name || selectedProfessional?.partner?.name,
      );
      setPhone(
        selectedProfessional?.phone_number ||
          selectedProfessional?.partner?.phone_number,
      );
      setEmail(
        selectedProfessional?.email || selectedProfessional?.partner?.email,
      );
      setIndustry(
        selectedProfessional?.industry?.name ||
          selectedProfessional?.partner?.industry?.name,
      );
    }, [navigation, selectedProfessional]),
  );

  useFocusEffect(
    useCallback(() => {
      getReferralsList();
    }, [navigation]),
  );

  const getReferralsList = () => {
    try {
      setLoading(true);

      const data = new FormData();
      if (selectedProfessional) {
        if (
          selectedProfessional?.type === 'Company' ||
          selectedProfessional?.partnered_type === 'Company'
        ) {
          data.append(
            'company_id',
            selectedProfessional?.partner?.id || selectedProfessional?.id,
          );
        } else {
          data.append(
            'user_id',
            selectedProfessional?.partner?.id || selectedProfessional?.id,
          );
        }
        data.append(
          'type',
          selectedProfessional?.type ||
            selectedProfessional?.partnered_type === 'Rep' ||
            selectedProfessional?.partnered_type === 'User'
            ? 'user'
            : 'company',
        );

        const cbSuccess = res => {
          setLoading(false);
        };

        const cbFailure = mes => {
          setLoading(false);
        };
        if (userType) {
          dispatch(
            getSelectedUserReferrals(
              data,
              token,
              userType,
              cbSuccess,
              cbFailure,
            ),
          );
        }
      }
    } catch (error) {
      setLoading(false);
    }
  };

  const tagSelected = item => {
    setSelectedTag(item?.title);
    dispatch({
      type: REFER_DETAILS_TAG,
      payload: item,
    });
  };

  const itemPressed = item => {
    dispatch({
      type: EXPAND_REFERRAL,
      payload: item,
    });
  };

  const removeFromTeam = () => {
    setShow(false);
    setLoading(true);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
        navigation.goBack();
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(
      removeFromTeamRequest(
        selectedProfessional?.id,
        token,
        cbSuccess,
        cbFailure,
      ),
    );
  };

  const suspendUser = () => {
    setShow(false);
    setLoading(true);

    const data = new FormData();
    data.append('id', selectedProfessional?.id);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
        navigation.goBack();
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(suspendUserRequest(data, token, cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        onPressBack={() => navigation.goBack()}
        leftIcon={appIcons.backArrow}
        containerStyle={styles.containerStyle}
      />
      <ScrollView
        style={{flex: 1}}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}>
        <View style={styles.imageView}>
          <Image
            source={{
              uri:
                !!selectedProfessional?.image ||
                !!selectedProfessional?.partner?.image
                  ? selectedProfessional?.image ||
                    selectedProfessional?.partner?.image
                  : default_img,
            }}
            style={styles.imageStyle}
          />
          {userType === 'Company' && teamflow && (
            <TouchableOpacity
              style={styles.optionsButton}
              onPress={() => setShow(true)}>
              <Image source={appIcons.optionsIcon} style={styles.iconsStyle} />
            </TouchableOpacity>
          )}
        </View>
        <Text style={styles.nameText}>
          {selectedProfessional?.name || selectedProfessional?.partner?.name}
        </Text>
        <Text style={styles.professionTxt}>
          {selectedProfessional?.industry?.name ||
            selectedProfessional?.partner?.industry?.name}
        </Text>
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
        {selectedTag === 'Details' ? (
          <Fragment>
            <Text style={styles.heading}>Details</Text>
            <Input
              label={'Full Name'}
              labelStyle={styles.labelStyle}
              value={name}
              onChangeText={txt => setName(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />

            <Input
              label={'Phone Number'}
              labelStyle={styles.labelStyle}
              value={phone}
              onChangeText={txt => setPhone(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <Input
              label={'Email Address'}
              labelStyle={styles.labelStyle}
              value={email}
              onChangeText={txt => setEmail(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <Input
              label={'Industry'}
              labelStyle={styles.labelStyle}
              value={industry}
              onChangeText={txt => setIndustry(txt)}
              containerStyle={styles.inputContainer}
              inputContainerStyle={styles.inputContainerStyle}
              inputStyle={styles.inputStyle}
              editable={false}
            />
            <AppButton
              title={'Start Referral'}
              buttonStyle={styles.buttonStyle}
              onPress={() => navigation.navigate('ConfirmReferral')}
            />
          </Fragment>
        ) : null}
        {selectedTag === 'Bio' ? (
          !!selectedProfessional?.description ||
          !!selectedProfessional?.partner?.description ? (
            <View style={styles.bioTextView}>
              <Text style={styles.bioText}>
                {selectedProfessional?.description ||
                  selectedProfessional?.partner?.description}
              </Text>
            </View>
          ) : (
            <NothingToDisplay tagLine={'Nothing to Display'} />
          )
        ) : null}

        {selectedTag === 'Referrals' ? (
          userReferrals?.length > 0 ? (
            <FlatList
              data={userReferrals}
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
      </ScrollView>
      <Loader loading={loading} tagline={'Please wait ...'} />
      <TeamActionsSheet
        show={show}
        setShow={setShow}
        onPressRemove={() => removeFromTeam()}
        onPressSuspend={() => suspendUser()}
      />
    </SafeAreaView>
  );
};
export default ProfessionalDetails;
