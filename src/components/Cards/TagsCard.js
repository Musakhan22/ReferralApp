import React from 'react';
import {TouchableOpacity, Text, StyleSheet, Image} from 'react-native';
import {appIcons, colors, WP, HP, family, size} from '../../shared/exporter';

export const TagsCard = ({
  title,
  containerStyle,
  textStyle,
  onPress,
  isIcon,
  iconStyle,
  item,
  rightIcon,
  rightIconStyle,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.btnStyle, {...containerStyle}]}>
      {isIcon && (
        <Image source={item?.icon} style={[styles.iconStyle, iconStyle]} />
      )}
      <Text style={[styles.titleStyle, {...textStyle}]}>
        {item?.title || title}
      </Text>
      {rightIcon && (
        <Image source={rightIcon} style={[styles.iconStyle, rightIconStyle]} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  btnStyle: {
    borderRadius: 15,
    borderColor: colors.g10,
    borderWidth: 1,
  },
  titleStyle: {
    fontSize: size.xxxxtiny,
    fontFamily: family.Poppins_Regular,
    color: colors.b3,
  },
  iconStyle: {
    width: WP('4'),
    height: WP('4'),
    resizeMode: 'contain',
    marginHorizontal: WP('1'),
  },
});
