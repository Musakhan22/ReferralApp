import React from 'react';
import Modal from 'react-native-modal';
import {
  View,
  StyleSheet,
  Platform,
  ActivityIndicator,
  Text,
} from 'react-native';
import {WP, HP, colors, family, size} from '../../shared/exporter';

export const Loader = ({loading, tagline}) => {
  return (
    <Modal
      avoidKeyboard={true}
      isVisible={loading}
      hasBackdrop={false}
      style={styles.container}>
      <View style={styles.alert}>
        <ActivityIndicator
          size={'large'}
          color={colors.blue}
          animating={loading}
        />
        {tagline && <Text style={styles.tagline}>{tagline}</Text>}
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    margin: 0,
    backgroundColor: 'rgba(0,0,0, 0.1)',
  },
  alert: {
    justifyContent: 'center',
  },
  alertWithTagline: {
    backgroundColor: colors.white,
    justifyContent: 'center',
    borderRadius: WP('1'),
    width: WP('80'),
    ...Platform.select({
      ios: {
        shadowColor: colors.black,
        shadowOffset: {width: 0, height: 6},
        shadowOpacity: 0.2,
      },
      android: {
        elevation: 1,
      },
    }),
  },
  tagline: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    marginTop: HP('1'),
    textAlign: 'center',
    alignSelf: 'center',
    color: colors.blue,
  },
});
