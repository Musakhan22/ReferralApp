import {useFocusEffect} from '@react-navigation/native';
import React, {Component, useCallback, useState} from 'react';
import {View, Text, SafeAreaView, FlatList} from 'react-native';
import {useDispatch, useSelector} from 'react-redux';
import {
  AppHeader,
  InvitationsPlaceholder,
  InviteCard,
  NothingToDisplay,
} from '../../../../../components';
import {
  acceptCompanyInviteRequest,
  declineCompanyInviteRequest,
  getAppInvitesRequest,
} from '../../../../../redux/actions';
import {appIcons} from '../../../../../shared/exporter';
import styles from './styles';

const Invitations = ({navigation}) => {
  const [loading, setLoading] = useState(true);

  const dispatch = useDispatch();
  const {token} = useSelector(state => state.auth);
  const {invitesList} = useSelector(state => state.invite);

  useFocusEffect(
    useCallback(() => {
      getCompanyInvites();
    }, [navigation]),
  );

  const getCompanyInvites = () => {
    setLoading(true);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(getAppInvitesRequest(token, cbSuccess, cbFailure));
  };

  const acceptInvite = item => {
    setLoading(true);
    const data = new FormData();
    data.append('id', item?.id);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
        getCompanyInvites();
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(acceptCompanyInviteRequest(data, token, cbSuccess, cbFailure));
  };

  const declineInvite = item => {
    setLoading(true);
    const data = new FormData();
    data.append('id', item?.id);

    const cbSuccess = res => {
      setTimeout(() => {
        setLoading(false);
        getCompanyInvites();
      }, 1500);
    };

    const cbFailure = mes => {
      setTimeout(() => {
        setLoading(false);
      }, 1500);
    };

    dispatch(declineCompanyInviteRequest(data, token, cbSuccess, cbFailure));
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Referral Pro Invites'}
        leftIcon
        onPressBack={() => navigation.goBack()}
        titleStyle={styles.titleStyle}
        contentContainerStyle={styles.contentContainerStyle}
        containerStyle={styles.containerStyle}
      />

      {loading ? (
        <InvitationsPlaceholder />
      ) : (
        <FlatList
          refreshing={loading}
          onRefresh={() => getCompanyInvites()}
          data={invitesList}
          key={(item, index) => item + index.toString()}
          contentContainerStyle={styles.flatListContentContainer}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => (
            <InviteCard
              item={item}
              onPressAccept={() => acceptInvite(item)}
              onPressDecline={() => declineInvite(item)}
            />
          )}
          ListEmptyComponent={
            <NothingToDisplay tagLine={'No Invitations Found'} />
          }
        />
      )}
    </SafeAreaView>
  );
};

export default Invitations;
