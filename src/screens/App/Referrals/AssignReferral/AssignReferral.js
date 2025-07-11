import React, {useEffect, useState, useCallback} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {
  FlatList,
  Image,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppButton,
  AppHeader,
  Input,
  NothingToDisplay,
  RadioButtonCard,
  RadioButtonPlaceholder,
  ReferralModal,
  TagsCard,
} from '../../../../components';
import {SELECT_TEAM_MEMBER} from '../../../../redux/actions/types';
import {appIcons, HP, WP} from '../../../../shared/exporter';
import styles from './styles';
import {
  assignReceivedReferral,
  getTeamMembersRequest,
} from '../../../../redux/actions';

const AssignReferral = props => {
  const [search, setSearch] = useState();
  const [selected, setSelected] = useState();
  const [loader, setLoader] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(10);

  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const {teamMembers} = useSelector(state => state.team);
  const dispatch = useDispatch();

  let selectedRef = props?.route?.params;

  useFocusEffect(
    useCallback(() => {
      getTeamMembersList();
    }, [props.navigation]),
  );

  const getTeamMembersList = () => {
    setLoader(true);
    try {
      const cbSuccess = res => {
        setLoader(false);
      };

      const cbFailure = mes => {
        setLoader(false);
      };

      if (userType) {
        dispatch(getTeamMembersRequest(token, cbSuccess, cbFailure));
      }
    } catch (e) {
      alert('catch', e.toString());
      setLoader(false);
    }
  };

  const SelectIndustry = item => {
    setSelected(item);
    dispatch({
      type: SELECT_TEAM_MEMBER,
      payload: item,
    });
  };

  const onPressNext = () => {
    if (selected && selectedRef) {
      setLoading(true);

      const data = new FormData();
      data.append('id', selectedRef?.id);
      data.append('user_id', selected?.id);

      const cbSuccess = res => {
        setTimeout(() => {
          setLoading(false);
          if (
            res?.mmessage === 'Assign Referral against this id is not present'
          ) {
            alert(res?.mmessage);
          } else {
            setTimeout(() => {
              setShow(true);
            }, 1000);
          }
        }, 1500);
      };

      const cbFailure = mes => {
        setTimeout(() => {
          setLoading(false);
        }, 1500);
      };

      dispatch(assignReceivedReferral(data, token, cbSuccess, cbFailure));
    } else {
      alert('Please select team member you want to assign');
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <AppHeader
        title={'Assign This Referral'}
        leftIcon
        titleIcon={appIcons.shareWithPerson}
        onPressBack={() => props.navigation.goBack()}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />
      <View style={{flexGrow: 1}}>
        <Text style={styles.subTitleTxt}>Select Your Team Member</Text>

        <View style={styles.flatListView}>
          {loader ? (
            <RadioButtonPlaceholder />
          ) : (
            <FlatList
              data={teamMembers?.slice(0, count)}
              showsVerticalScrollIndicator={false}
              key={(item, index) => item + index.toString()}
              style={styles.flatlistStyle}
              renderItem={({item, index}) => (
                <RadioButtonCard
                  item={item}
                  isProfessional
                  noTag={true}
                  onPress={() => SelectIndustry(item)}
                />
              )}
              ListFooterComponent={
                teamMembers?.length > count ? (
                  <TagsCard
                    title={'Load More'}
                    containerStyle={styles.loadMoreBtn}
                    onPress={() => setCount(count + 10)}
                  />
                ) : null
              }
              ListEmptyComponent={
                <NothingToDisplay tagLine={'No Result Found'} />
              }
            />
          )}
        </View>

        <AppButton
          title={'Assign Referral'}
          onPress={() => onPressNext()}
          buttonStyle={styles.btnStyle}
        />
      </View>

      {show && (
        <ReferralModal
          show={show}
          isAssigned
          onPressHide={() => {
            setShow(false);
            props.navigation.replace('App');
            props.navigation.setParams({item: false});
          }}
        />
      )}
    </SafeAreaView>
  );
};

export default AssignReferral;
