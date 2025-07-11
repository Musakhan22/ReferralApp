import {Platform, StatusBar, StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  headerStyle: {
    paddingTop: HP('3'),
  },
  labelStyle: {
    color: colors.b2,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_SemiBold,
    alignSelf: 'flex-start',
    marginLeft: WP('2'),
    marginTop: WP('2'),
  },
  scrollViewStyle: {
    alignItems: 'center',
    padding: WP('3'),
    flexGrow: 1,
  },
  inputContainerStyle: {
    width: '95%',
  },
  btnStyle: {
    width: '90%',
    marginVertical: HP('6'),
  },
  txtContainer: {
    paddingVertical: HP('3'),
    alignItems: 'center',
  },
  appBtnTitle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
  },
  txtStyle: {
    color: colors.g5,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Regular,
  },
  scrollStyle: {
    width: '100%',
    paddingTop: HP('2'),
  },
  iconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  textItemStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.g5,
  },
  dropStyle: {
    borderRadius: 7,
    marginHorizontal: WP('2'),
    paddingHorizontal: WP('4'),
    paddingVertical: WP('1.5'),
    marginVertical: WP('2'),
    backgroundColor: colors.g9,
    width: '90%',
    alignSelf: 'flex-start',
  },
  selectTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.g5,
  },
  itemStyle: {
    backgroundColor: colors.white,
    paddingHorizontal: WP('2'),
    paddingVertical: WP('2'),
  },
  textItemStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.g1,
  },
});

export default styles;
