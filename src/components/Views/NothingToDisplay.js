import React from 'react';
import {View, Text, StyleSheet, Dimensions} from 'react-native';
import {colors, family, HP, size} from '../../shared/exporter';

export const NothingToDisplay = ({tagLine, containerStyle}) => {
  return (
    <View style={[styles.container, {...containerStyle}]}>
      <Text style={styles.textStyle}>{tagLine}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    width: '100%',
    height: HP('60'),
  },
  textStyle: {
    color: colors.blue,
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
  },
});
