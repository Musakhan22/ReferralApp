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
import {useDispatch, useSelector} from 'react-redux';
import {SELECTED_SORT} from '../../redux/actions/types';
import {colors, family, HP, size, WP} from '../../shared/exporter';

export const SortReferrals = ({show, setShow, setSelectedSort}) => {
  const {sortList} = useSelector(state => state.referrals);
  const dispatch = useDispatch();

  const applySort = item => {
    dispatch({
      type: SELECTED_SORT,
      payload: item,
    });
    setSelectedSort(item);
    setShow(false);
  };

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
        <Text style={styles.titleStyle}>Sort By</Text>
        <FlatList
          data={sortList}
          key={(item, index) => item + index.toString()}
          renderItem={({item, index}) => (
            <TouchableOpacity onPress={() => applySort(item)}>
              <Text
                style={
                  item?.selected ? styles.selectedTextStyle : styles.textStyle
                }>
                {item?.key}
              </Text>
            </TouchableOpacity>
          )}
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
    paddingBottom: HP('8'),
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
  titleStyle: {
    color: colors.b2,
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.xxlarge,
    alignSelf: 'center',
    marginVertical: WP('2'),
  },
  textStyle: {
    color: colors.g1,
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    marginVertical: WP('2'),
  },
  selectedTextStyle: {
    color: colors.b2,
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.normal,
    marginVertical: WP('2'),
  },
});
