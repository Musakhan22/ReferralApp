import React, {useState} from 'react';
import {StyleSheet, Text, View, Image} from 'react-native';
import Modal from 'react-native-modal';
import {colors, WP, family, appIcons, size, HP} from '../../shared/exporter';

export const ReferralModal = ({show, onPressHide, isInvite, isAssigned}) => {
  return (
    <View style={styles.container}>
      <Modal onBackdropPress={onPressHide} isVisible={show}>
        <View style={styles.modalContainer}>
          <Image source={appIcons.sentReferralIcon} style={styles.iconStyle} />
          <Text style={styles.headingStyle}>
            {isInvite
              ? 'Invite sent\nsuccessfully'
              :isAssigned
              ? 'Assiged Referral\nSuccessfully'
              : 'Your referral sent\nsuccessfully'}
          </Text>
          {isInvite && (
            <Text style={styles.subtitle}>
              Your invite has been successfully sent to your friend, will be
              added to your team.
            </Text>
          )}
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  modalContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    paddingVertical: HP('5'),
    paddingHorizontal: HP('5'),
    borderRadius: 20,
  },
  iconStyle: {
    width: WP('20'),
    height: WP('20'),
    resizeMode: 'contain',
  },
  headingStyle: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.h5,
    color: colors.g5,
    textAlign: 'center',
    marginTop: HP('3'),
    marginBottom: WP('3'),
  },
  subtitle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g1,
    textAlign: 'center',
  },
});
