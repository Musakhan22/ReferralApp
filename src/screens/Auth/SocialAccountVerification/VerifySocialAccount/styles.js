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
    fontFamily: family.Poppins_Thin,
  },
  scrollViewStyle: {
    alignItems: 'center',
    flex: 1,
    padding: WP('3'),
  },
  inputContainerStyle: {
    width: '95%',
  },
  btnStyle: {
    width: '90%',
    marginTop: HP('6'),
  },
  appBtnTitle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
  },
  bottomTxt: {
    bottom: HP('2'),
    alignSelf: 'center',
    fontSize: size.xxlarge,
    fontFamily: family.Montserrat_Bold,
    color: colors.b2,
  },
  scrollStyle: {
    width: '100%',
    paddingTop: HP('2'),
  },
  iconStyle: {
    width: 20,
    height: 20,
    resizeMode: 'contain',
  },
  description: {
    alignSelf: 'flex-start',
    paddingHorizontal: WP('3'),
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.g18,
    marginBottom: WP('3'),
  },
  countryPickerStyle: {
    backgroundColor: colors.g9,
    borderWidth: 0,
  },
  inputStyle: {
    fontFamily: family.OpenSans_Regular,
    fontSize: size.small,
    borderBottomWidth: 0,
    paddingHorizontal: WP('1.5'),
    color: colors.black,
  },
  countryPickerView: {
    alignSelf: 'flex-start',
    marginLeft: WP('2'),
  },
  countryLabelStyle: {
    color: colors.b2,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Bold,
    alignSelf: 'flex-start',
  },
  appName: {
    width: WP('40'),
    height: WP('12'),
    resizeMode: 'contain',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 25,
  },
});

export default styles;
