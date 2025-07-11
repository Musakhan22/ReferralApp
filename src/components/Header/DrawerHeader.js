import React, { Fragment } from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';
import { useSelector } from 'react-redux';
import {
  appIcons,
  colors,
  family,
  size,
  WP,
} from '../../shared/exporter';
import { default_img } from '../../shared/utilities/constant';
import { IconButton } from '../Button/IconButton';

export const DrawerHeader = ({
  isDivider = false,
  user,
  userType,
  onPressClose,
  onPressCamera,
}) => {
  const { userInfo, profile_image } = useSelector(state => state.auth);

  return (
    <Fragment>
      <View style={styles.container}>
        <View style={styles.topHeader}>
          <Text style={styles.firstNameStyle}></Text>
          <IconButton
            icon={appIcons.closeIcon}
            iconStyle={styles.closeIconStyle}
            buttonStyle={styles.closeBtn}
            onPress={onPressClose}
          />
        </View>

        <View style={styles.imageContainer}>
          <View style={styles.imageView}>
            <Image
              source={{
                uri: profile_image ? profile_image : default_img,
              }}
              style={styles.imagestyle}
            />
          </View>

          <Text style={styles.fullNameStyle}>{userInfo?.name || 'User'}</Text>
        </View>
      </View>
    </Fragment>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    alignItems: 'flex-start',
    justifyContent: 'center',
    paddingVertical: WP('5'),
    paddingHorizontal: WP('6'),
  },
  topHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginVertical: WP('2'),
    alignItems: 'center',
  },
  imageView: {
    borderColor: colors.blue,
    borderWidth: 4,
    width: WP('40'),
    height: WP('40'),
    borderRadius: WP('40'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagestyle: {
    width: WP('35'),
    height: WP('35'),
    borderRadius: WP('35'),
    backgroundColor: colors.g2,
  },
  iconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  cameraBtn: {
    backgroundColor: colors.blue,
    borderRadius: WP('10'),
    width: WP('10'),
    height: WP('10'),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: WP('14'),
    left: WP('30'),
  },
  closeIconStyle: {
    tintColor: colors.white,
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  closeBtn: {
    width: WP('8'),
    height: WP('8'),
    backgroundColor: colors.b2,
  },
  firstNameStyle: {
    fontSize: size.xxlarge,
    fontFamily: family.Poppins_Medium,
    color: colors.black,
    width: '90%',
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullNameStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.b3,
    marginVertical: WP('2'),
  },
});
