import React from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Image,
  FlatList,
  Linking,
  Platform,
} from 'react-native';
import {AppHeader, SocialPlatforms} from '../../../components';
import {appImages} from '../../../shared/exporter';
import {inviteVia} from '../../../shared/utilities/constant';
import Share from 'react-native-share';
import styles from './styles';
import {useSelector} from 'react-redux';

const InviteFriend = ({navigation}) => {
  const {userInfo} = useSelector(state => state.auth);

  const url = 'http://52.55.254.156/admins/sign_in';
  const message =
    userInfo?.name +
    ' is inviting you download The Referral Pro! Quickly and easily connect your friends and business partners with your favorite businesses.';

  const sharePost = platform => {
    if (platform === 'Facebook') {
      Share.shareSingle({
        url: url,
        title: 'Share',
        message: message,
        social: Share.Social.FACEBOOK,
      });
    } else if (platform === 'Instagram') {
      if (Platform.OS === 'ios') {
        const shareOptions = {
          url: `instagram://share?url=${url}`,
          social: Share.Social.INSTAGRAM,
          message: message,
          title: message,
        };
        Share.shareSingle(shareOptions);
      } else {
        Linking.openURL(`https://www.instagram.com/create/story`);
      }
    } else if (platform === 'Twitter') {
      Share.shareSingle({
        url: url,
        title: 'Share',
        message: message,
        social: Share.Social.TWITTER,
        type: 'url',
      });
    } else if (platform === 'Contacts') {
      if (Platform.OS === 'android') {
        const shareOptions = {
          title: 'Share via',
          message: message,
          social: Share.Social.SMS,
          recipient: '',
          url: url,
        };

        Share.shareSingle(shareOptions);
      } else {
        Linking.openURL(
          `sms:/open?addresses=${''}&body=${message}\nhttp://52.55.254.156/admins/sign_in`,
        );
      }
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <AppHeader
        title={'Invite a Friend'}
        leftIcon
        onPressBack={() => navigation.replace('App')}
        titleStyle={styles.titleStyle}
        contentContainerStyle={styles.contentContainerStyle}
        containerStyle={styles.containerStyle}
      />

      <Image source={appImages.inviteFriend} style={styles.imageStyle} />
      <Text style={styles.heading}>
        Please share the code below for{'\n'}your friends to join the The
        Referral Pro.
      </Text>

      <View>
        <FlatList
          data={inviteVia}
          key={(item, index) => item + index.toString()}
          contentContainerStyle={styles.contentContainerFL}
          style={{width: '90%'}}
          showsVerticalScrollIndicator={false}
          renderItem={({item, index}) => (
            <SocialPlatforms
              item={item}
              onPress={() => sharePost(item.title)}
            />
          )}
        />
      </View>
    </SafeAreaView>
  );
};

export default InviteFriend;
