import {useFocusEffect} from '@react-navigation/native';
import React, {Component, useCallback, useState} from 'react';
import {View, Text, StyleSheet, SafeAreaView, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppHeader,
  MyPartnerCard,
  NothingToDisplay,
  PartnersPlaceholder,
  TagsCard,
} from '../../../../../components';
import {getPartnersRequest} from '../../../../../redux/actions';
import {appIcons} from '../../../../../shared/exporter';
import styles from './styles';

const MyPartners = ({navigation}) => {
  const [count, setCount] = useState(10);
  const [loading, setLoading] = useState(false);

  const {partners} = useSelector(state => state.refer);
  const {token} = useSelector(state => state.auth);
  const {userType} = useSelector(state => state.userType);
  const dispatch = useDispatch();

  useFocusEffect(
    useCallback(() => {
      getPartnersList();
    }, []),
  );

  const getPartnersList = () => {
    setLoading(true);
    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1000);
    };

    dispatch(getPartnersRequest(token, userType, cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'My Partners'}
        titleIcon={appIcons.partnerIcon}
        leftIcon
        contentContainerStyle={styles.headerContentContainer}
        titleIconStyle={styles.headerTitleIcon}
        titleStyle={styles.headerTitle}
        onPressBack={() => navigation.goBack()}
      />

      {loading ? (
        <PartnersPlaceholder array={[1, 2, 3, 4, 5, 6, 7, 8, 9]} />
      ) : (
        <FlatList
          data={partners?.slice(0, count)}
          style={styles.flatlistStyle}
          showsVerticalScrollIndicator={false}
          key={(item, index) => item + index.toString()}
          renderItem={({item, index}) => (
            <MyPartnerCard
              user={item}
              containerStyle={styles.partnerContainerStyle}
              onPress={() => navigation.navigate('ReferPartner')}
            />
          )}
          ListFooterComponent={
            count < partners?.length ? (
              <TagsCard
                title={'More'}
                containerStyle={styles.loadMoreBtn}
                onPress={() => setCount(count + 10)}
              />
            ) : null
          }
          ListEmptyComponent={
            <NothingToDisplay tagLine={'No Partners Found'} />
          }
        />
      )}
    </SafeAreaView>
  );
};

export default MyPartners;
