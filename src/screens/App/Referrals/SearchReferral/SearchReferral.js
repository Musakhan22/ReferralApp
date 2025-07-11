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
  AssignReceivedRefCard,
  Input,
  NothingToDisplay,
  RadioButtonCard,
  ReferralPlaceholder,
  TagsCard,
} from '../../../../components';
import {
  RECEIVED_REFERRAL_C0MPANY,
  SELECT_PROFESSION,
} from '../../../../redux/actions/types';
import {appIcons, HP, WP} from '../../../../shared/exporter';
import styles from './styles';
import {searchReceivedReferrals} from '../../../../redux/actions';

const SearchReferral = ({navigation}) => {
  const [search, setSearch] = useState('');
  const [loader, setLoader] = useState(false);
  const [count, setCount] = useState(10);

  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const {receivedSearch} = useSelector(state => state.referrals);
  const dispatch = useDispatch();

  useEffect(() => {
    searchIndustry();
  }, [search]);

  useEffect(() => {}, []);

  const searchIndustry = () => {
    setLoader(true);
    const cbSuccess = res => {
      setTimeout(() => {
        setLoader(false);
      }, 1000);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoader(false);
      }, 1000);
    };

    dispatch(searchReceivedReferrals(search, token, cbSuccess, cbFailure));
  };

  const onToggleR_referral = item => {
    dispatch({
      type: RECEIVED_REFERRAL_C0MPANY,
      payload: item,
    });
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <AppHeader
        title={'Search'}
        leftIcon
        onPressBack={() => navigation.goBack()}
        contentContainerStyle={styles.contentContainerStyle}
        titleStyle={styles.appHeaderTitle}
        containerStyle={styles.headerContainerStyle}
      />

      <Input
        value={search}
        onChangeText={txt => setSearch(txt)}
        placeholder={'Search rep or company'}
        inputContainerStyle={styles.inputContainerStyle}
        rightIcon={
          search?.length > 0 ? (
            <TouchableOpacity
              onPress={() => {
                setSearch('');
              }}>
              <Image
                source={appIcons.closeIcon}
                style={styles.closeIconStyle}
              />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity>
              <Image source={appIcons.search} style={styles.searchIconStyle} />
            </TouchableOpacity>
          )
        }
      />

      <View style={styles.flatListView}>
        {loader ? (
          <ReferralPlaceholder array={[1, 2, 3, 4, 5, 6]} />
        ) : (
          <FlatList
            data={receivedSearch || []}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.flatListContainer}
            keyExtractor={(item, index) => item + index.toString()}
            renderItem={({item, index}) => (
              <AssignReceivedRefCard
                item={item}
                onPress={() => {
                  if (item?.referral_assigned_company) {
                    navigation.navigate('AssignReferral', item);
                  }
                }}
                onPressIcon={() => onToggleR_referral(item)}
                onStatusPress={data => {}}
                // onStatusPress={data => changeStatus(data, item)}
                // onPressSend={() => sendNote(item)}
                onPressSend={() => {}}
              />
            )}
            ListEmptyComponent={
              <NothingToDisplay tagLine={'No Referral Found'} />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default SearchReferral;
