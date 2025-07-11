import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import {colors, family, HP, size} from '../../shared/exporter';

export const AppButton = ({
  title,
  onPress,
  buttonStyle,
  titleStyle,
  backgroundColor = colors.blue,
  loading,
  loaderColor = colors.white,
  disabled,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled}
      style={[
        styles.buttonStyle,

        {...buttonStyle, backgroundColor: backgroundColor},
      ]}>
      {loading ? (
        <ActivityIndicator size={'small'} color={loaderColor} />
      ) : (
        <Text style={[styles.titleStyle, titleStyle]}>{title}</Text>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonStyle: {
    width: '90%',
    padding: HP('2'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 10,
  },
  titleStyle: {
    color: colors.white,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Medium,
  },
});
