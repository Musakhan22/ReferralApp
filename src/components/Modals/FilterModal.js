import React, {Fragment, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  Dimensions,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import {CheckBox} from 'react-native-elements';
import Modal from 'react-native-modal';
import {useDispatch, useSelector} from 'react-redux';
import {appIcons, colors, family, HP, size, WP} from '../../shared/exporter';
import {App_Name} from '../../shared/utilities/constant';
import {IconButton} from '../Button/IconButton';
import {AppHeader} from '../Header/AppHeader';
import {Input} from '../Input/Input';
import moment from 'moment';
import {CLEAR_FILTER, REFERRAL_FILTERS} from '../../redux/actions/types';
import {AppButton} from '../Button/AppButton';

export const FilterModal = ({show, setShow, onPressClrTxt}) => {
  const {userType} = useSelector(state => state.userType);
  const {filter} = useSelector(state => state.filter);
  const dispatch = useDispatch();

  const [apply, setApply] = useState(false);
  const [filters, setFilters] = useState(null);

  useEffect(() => {
    setFilters(filter);
  }, [filter]);

  const returnPressed = () => {
    setShow(false);
    setFilters(filter);
  };

  const onTogglePress = data => {
    setFilters(
      filters.map(obj =>
        obj.id === data.id ? {...obj, selected: !obj.selected} : {...obj},
      ),
    );
  };

  const applyFilters = () => {
    setShow(false);
    dispatch({
      type: REFERRAL_FILTERS,
      payload: filters,
    });
  };

  return (
    <Modal
      isVisible={show}
      swipeDirection={'right'}
      style={styles.modalStyle}
      animationIn="slideInRight"
      animationOut="slideOutRight"
      onBackdropPress={() => returnPressed()}
      onBackButtonPress={() => returnPressed()}>
      <SafeAreaView style={styles.mainContainer}>
        <AppHeader
          title={'Filter'}
          leftIcon={appIcons.backArrow}
          leftIconStyle={styles.leftIconStyle}
          contentContainerStyle={styles.headerContentContainer}
          titleStyle={styles.headerTitle}
          titleIcon={appIcons.noFilterIcon}
          titleIconStyle={styles.titleIconStyle}
          onPressBack={() => returnPressed()}
        />
        <View style={styles.subContainer}>
          <Text style={styles.StatusTxt}>Status</Text>

          <FlatList
            data={filters}
            keyExtractor={(item, index) => item + index.toString()}
            renderItem={({item, index}) => (
              <TouchableOpacity
                style={styles.checkBoxViewStyle}
                onPress={() => onTogglePress(item)}>
                <CheckBox
                  checked={item?.selected}
                  checkedIcon={
                    <Image
                      source={appIcons.squareChecked}
                      style={styles.checkBoxIconStyle}
                    />
                  }
                  uncheckedIcon={
                    <Image
                      source={appIcons.squareUnchecked}
                      style={styles.checkBoxIconStyle}
                    />
                  }
                  containerStyle={styles.checkBoxStyle}
                  onPress={() => onTogglePress(item)}
                  style={styles.checkBoxStyle}
                />

                <Text style={styles.checkBoxText}>{item?.title}</Text>
              </TouchableOpacity>
            )}
          />
        </View>
        <View style={styles.containerStyle}>
          <AppButton
            title={'Clear'}
            buttonStyle={styles.clearButtonStyle}
            backgroundColor={colors.white}
            titleStyle={styles.clearFilterTxt}
            onPress={() => onPressClrTxt()}
          />
          <AppButton
            title={'Apply'}
            buttonStyle={styles.buttonStyle}
            onPress={() => applyFilters()}
          />
        </View>
      </SafeAreaView>
    </Modal>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  leftIconStyle: {
    width: WP('4.5'),
    height: WP('4.5'),
    resizeMode: 'contain',
  },
  modalStyle: {
    flex: 1,
    margin: 0,
    marginLeft: '25%',
    justifyContent: 'flex-end',
  },
  headerContentContainer: {
    paddingHorizontal: 0,
    marginHorizontal: 0,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerTitle: {
    textAlign: 'center',
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.g5,
  },
  titleIconStyle: {
    width: WP('4'),
    height: WP('4'),
    resizeMode: 'contain',
  },
  checkBoxViewStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: WP('3'),
  },
  checkBoxStyle: {
    padding: 0,
  },
  checkBoxText: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.g1,
  },
  checkBoxIconStyle: {
    width: WP('4'),
    height: WP('4'),
    resizeMode: 'contain',
  },
  StatusTxt: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.large,
    color: colors.g5,
    marginVertical: WP('5'),
    marginHorizontal: WP('2'),
  },
  subContainer: {
    paddingHorizontal: WP('4'),
  },
  clearFilterTxt: {
    color: colors.blue,
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
  },
  clearBtn: {
    position: 'absolute',
    bottom: HP('5'),
    alignSelf: 'center',
  },
  inputContainerStyle: {
    backgroundColor: colors.white,
    paddingHorizontal: 0,
    paddingLeft: WP('2'),
    borderColor: colors.g1,
    borderWidth: 1,
    borderBottomWidth: 1,
  },
  inputStyle: {
    paddingHorizontal: 0,
    color: colors.blue,
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
  },
  iconStyle: {
    tintColor: colors.white,
    width: WP('5'),
    height: WP('5'),
  },
  iconBtnStyle: {
    borderRadius: 5,
  },
  buttonStyle: {
    width: '38%',
    borderRadius: 10,
    padding: 0,
    paddingVertical: HP('1.5'),
  },
  clearButtonStyle: {
    width: '38%',
    borderWidth: 2,
    borderColor: colors.blue,
    borderRadius: 10,
    padding: 0,
    paddingVertical: HP('1.5'),
  },
  containerStyle: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    position: 'absolute',
    bottom: HP('8'),
    alignItems: 'center',
    width: '100%',
  },
});
