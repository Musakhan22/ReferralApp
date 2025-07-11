import React, {Fragment} from 'react';
import {View, Text, StyleSheet, Image, TouchableOpacity} from 'react-native';
import {CheckBox} from 'react-native-elements';
import {appIcons, colors, family, size, WP, HP} from '../../shared/exporter';
import {default_img} from '../../shared/utilities/constant';
import {TagsCard} from './TagsCard';

export const RadioButtonCard = ({
  item,
  onPress,
  isProfessional,
  noTag = false,
}) => {
  return (
    <Fragment>
      {isProfessional === true ? (
        <TouchableOpacity style={styles.mainContainer} onPress={onPress}>
          <View style={styles.subContainer}>
            <CheckBox
              checked={item?.selected}
              checkedIcon={
                <Image
                  source={appIcons.toggleChecked}
                  style={styles.iconStyle}
                />
              }
              uncheckedIcon={
                <Image
                  source={appIcons.toggleUnchecked}
                  style={styles.iconStyle}
                />
              }
              containerStyle={styles.checkBoxStyle}
              onPress={onPress}
              style={styles.checkBoxStyle}
            />
            <Image
              source={{
                uri: !!item?.image ? item?.image : default_img,
              }}
              style={styles.imageStyle}
            />
            <View style={styles.txtView}>
              <Text style={styles.titleStyle}>{item?.name}</Text>
              <Text style={styles.subTitleStyle}>{item?.industry?.name}</Text>
            </View>
          </View>
          {noTag ? null : (
            <TagsCard
              title={item?.type}
              textStyle={styles.tagTxtStyle}
              containerStyle={{
                borderWidth: 0,
                backgroundColor:
                  item?.type !== 'Company' ? colors.light_pink : colors.blue,
              }}
            />
          )}
        </TouchableOpacity>
      ) : (
        <TouchableOpacity style={styles.containerStyle} onPress={onPress}>
          <CheckBox
            checked={item?.selected}
            checkedIcon={
              <Image source={appIcons.toggleChecked} style={styles.iconStyle} />
            }
            uncheckedIcon={
              <Image
                source={appIcons.toggleUnchecked}
                style={styles.iconStyle}
              />
            }
            containerStyle={styles.checkBoxStyle}
            onPress={onPress}
            style={styles.checkBoxStyle}
          />
          <Text style={styles.txtStyle}>{item?.title || item?.name}</Text>
        </TouchableOpacity>
      )}
    </Fragment>
  );
};

const styles = StyleSheet.create({
  containerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: WP('5'),
    paddingVertical: WP('3'),
  },
  iconStyle: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  checkBoxStyle: {
    padding: 0,
  },
  txtStyle: {
    color: colors.b2,
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
  },
  titleStyle: {
    color: colors.b1,
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
  },
  subTitleStyle: {
    color: colors.black,
    fontFamily: family.Poppins_Regular,
    fontSize: size.tiny,
  },
  imageStyle: {
    width: WP('12'),
    height: WP('12'),
    borderRadius: 50,
    backgroundColor: colors.g2,
  },
  txtView: {
    flexDirection: 'column',
    marginLeft: WP('2'),
    width: '70%',
  },
  tagTxtStyle: {
    paddingHorizontal: WP('2'),
    paddingVertical: HP('0.6'),
    color: colors.white,
    fontSize: size.tiny,
    fontFamily: family.Poppins_SemiBold,
  },
  mainContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    justifyContent: 'space-between',
    paddingHorizontal: WP('3'),
    paddingVertical: HP('1'),
  },
  subContainer: {
    flexDirection: 'row',
    width: '75%',
    alignItems: 'center',
  },
});
