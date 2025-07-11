import React from 'react';
import {View, TouchableOpacity, Image, Text, StyleSheet} from 'react-native';
import {appIcons, colors, family, HP, size, WP} from '../../shared/exporter';

export const SettingsCard = ({
  title,
  titleStyle,
  icon,
  iconStyle,
  containerStyle,
  onPress,
}) => {
  return (
    <TouchableOpacity
      style={[styles.containerStyle, {...containerStyle}]}
      onPress={onPress}>
      <Image source={icon} style={[styles.iconStyle, iconStyle]} />
      <Text style={[styles.textStyle, titleStyle]}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.g3,
    marginVertical: HP('1.5'),
    paddingVertical: HP('1.5'),
    marginHorizontal: WP('6'),
    paddingHorizontal: WP('2.5'),
    borderRadius: 15,
  },
  textStyle: {
    fontFamily: family.Inter_Medium,
    fontSize: size.normal,
    color: colors.g5,
    marginLeft: HP('1'),
  },
  iconStyle: {
    width: WP('7'),
    height: WP('7'),
    resizeMode: 'contain',
  },
});
