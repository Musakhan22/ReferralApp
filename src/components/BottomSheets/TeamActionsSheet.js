import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import Modal from 'react-native-modal';
import {colors, family, HP, size, WP} from '../../shared/exporter';
import {AppButton} from '../Button/AppButton';

export const TeamActionsSheet = ({
  show,
  setShow,
  onPressSuspend,
  onPressRemove,
}) => {
  return (
    <Modal
      isVisible={show}
      swipeDirection={['up', 'down']}
      style={styles.modalStyle}
      animationIn="slideInUp"
      animationOut="slideOutDown"
      onBackdropPress={() => setShow(false)}
      onBackButtonPress={() => setShow(false)}>
      <View style={styles.mainContainer}>
        <View style={styles.lineStyle} />
        <AppButton
          title={'Remove From Team'}
          onPress={onPressRemove}
          backgroundColor={colors.red}
          buttonStyle={styles.redButton}
        />
        <AppButton
          title={'Suspend User'}
          onPress={onPressSuspend}
          backgroundColor={colors.white}
          buttonStyle={styles.redBorderButton}
          titleStyle={styles.title}
        />
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    backgroundColor: colors.white,
    borderTopRightRadius: 20,
    borderTopLeftRadius: 20,
    paddingHorizontal: WP('6'),
    paddingBottom: HP('5'),
    alignItems: 'center',
  },
  modalStyle: {
    flex: 1,
    margin: 0,
    justifyContent: 'flex-end',
  },
  lineStyle: {
    backgroundColor: colors.g20,
    width: 50,
    height: 5,
    alignSelf: 'center',
    marginVertical: WP('2'),
    borderRadius: 10,
  },
  redButton: {
    width: '100%',
    marginTop: WP('2'),
  },
  redBorderButton: {
    width: '100%',
    marginVertical: WP('4'),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.red,
  },
  title: {
    color: colors.red,
  },
});
