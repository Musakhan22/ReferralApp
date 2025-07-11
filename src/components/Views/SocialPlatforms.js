import React from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {appIcons, colors, family, size, WP} from '../../shared/exporter';

export const SocialPlatforms = ({item, onPress}) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image source={item?.icon} style={styles.iconStyle} />
      <Text style={styles.titleStyle}>{item?.title}</Text>
      <TouchableOpacity onPress={onPress}>
        <Image source={appIcons.arrowIcon} style={styles.arrowIconStyle} />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: WP('3'),
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: WP('4'),
  },
  iconStyle: {
    width: WP('8'),
    height: WP('8'),
    resizeMode: 'contain',
  },
  arrowIconStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
    transform: [{rotate: '-90deg'}],
  },
  titleStyle: {
    width: '78%',
    fontFamily: family.Poppins_Medium,
    fontSize: size.small,
    color: colors.b4,
  },
});
