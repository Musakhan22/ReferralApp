import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  Platform,
} from 'react-native';
import {useSelector} from 'react-redux';
import {colors, family, size, WP} from '../../shared/exporter';
import {default_img} from '../../shared/utilities/constant';

export const InviteCard = ({item, onPressAccept, onPressDecline}) => {
  const {userInfo} = useSelector(state => state.auth);
  return (
    <View style={styles.container}>
      <Image
        source={{uri: !!item.image ? item.image : default_img}}
        style={styles.imageStyle}
      />
      <View style={styles.subContainer}>
        <Text style={styles.heading}>{item?.company_name}</Text>
        <Text style={styles.subHeading}>
          Hi {userInfo?.name}, {item?.company_name} invites you.
        </Text>
        <Text style={styles.industryText}>{item?.industrty?.name}</Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.acceptBtn} onPress={onPressAccept}>
            <Text style={styles.whiteText}>Accept</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.declineBtn} onPress={onPressDecline}>
            <Text style={styles.blueText}>Decline</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    shadowColor: Platform.OS === 'ios' ? '#00000080' : '#000000',
    shadowOpacity: 0.8,
    shadowOffset: {
      width: 1,
      height: 2,
    },
    shadowRadius: Platform.OS === 'ios' ? 4 : 24,
    elevation: Platform.OS === 'ios' ? 0 : 12,
    flexDirection: 'row',
    marginVertical: WP('2'),
    marginHorizontal: WP('5'),
    borderRadius: 5,
  },
  subContainer: {
    width: '72%',
    paddingVertical: WP('2'),
    paddingHorizontal: WP('3'),
  },
  buttonContainer: {
    flexDirection: 'row-reverse',
  },
  imageStyle: {
    width: WP('25'),
    height: '100%',
    borderTopLeftRadius: 5,
    borderBottomLeftRadius: 5,
    backgroundColor: colors.g2,
  },
  declineBtn: {
    paddingVertical: WP('1.8'),
    paddingHorizontal: WP('4'),
    borderRadius: 20,
    marginRight: WP('1'),
  },
  acceptBtn: {
    backgroundColor: colors.blue,
    paddingVertical: WP('1.8'),
    paddingHorizontal: WP('4'),
    borderRadius: 20,
  },
  whiteText: {
    color: colors.white,
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.tiny,
  },
  blueText: {
    color: colors.blue,
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.tiny,
  },
  heading: {
    color: colors.g5,
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.normal,
  },
  subHeading: {
    color: colors.g18,
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    marginVertical: WP('1'),
  },
  industryText: {
    color: colors.g18,
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
  },
});
