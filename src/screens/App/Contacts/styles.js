import {StyleSheet} from 'react-native';
import {colors, family, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  containerStyle: {
    paddingVertical: WP('2'),
    paddingHorizontal: WP('4'),
    justifyContent: 'space-between',
  },
  contentContainerStyle: {
    alignItems: 'center',
    width: '80%',
  },
  headingView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingLeft: WP('5'),
  },
  doneBtn: {
    paddingVertical: WP('3'),
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    paddingHorizontal: WP('5'),
  },
  contactTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.h6,
    color: colors.b1,
  },
  rowStyle: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyle: {
    left: 8,
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  doneTxt: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.blue,
  },
  contactView: {
    flex: 0.95,
    alignItems: 'center',
    justifyContent: 'center',
  },
  noContactTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.blue,
  },
  inputContainerStyle: {
    width: '95%',
    alignSelf: 'center',
    borderRadius: 15,
    height: WP('12.5'),
  },
  closeIconStyle: {
    height: WP('6'),
    width: WP('6'),
    resizeMode: 'contain',
  },
  searchIconStyle: {
    height: WP('7'),
    width: WP('7'),
    resizeMode: 'contain',
    tintColor: colors.blue,
  },
});

export default styles;
