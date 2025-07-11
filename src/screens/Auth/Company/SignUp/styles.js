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
  countryLabelStyle: {
    color: colors.b2,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_Bold,
    alignSelf: 'flex-start',
  },
  scrollViewStyle: {
    alignItems: 'center',
    flex: 1,
    padding: WP('3'),
  },
  inputContainerStyle: {
    width: '95%',
  },
  forgotTextStyle: {
    textAlign: 'right',
    fontSize: size.tiny,
    fontFamily: family.Poppins_Regular,
    color: colors.b1,
  },
  forgotBtnStyle: {
    marginRight: WP('8'),
    alignSelf: 'flex-end',
  },
  btnStyle: {
    width: '90%',
    marginTop: HP('6'),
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
  coloredTxtStyle: {
    color: colors.blue,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_SemiBold,
    textDecorationLine: 'underline',
    paddingVertical: WP('1'),
  },
  bottomTxt: {
    bottom: HP('2'),
    alignSelf: 'center',
    fontSize: size.xxlarge,
    fontFamily: family.Montserrat_Bold,
    color: colors.b2,
  },
  agreementBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    alignSelf: 'flex-start',
  },
  agreementTxt: {
    color: colors.b2,
    fontSize: size.tiny,
    fontFamily: family.Poppins_Regular,
  },
  agreementTxtBold: {
    color: colors.b2,
    fontSize: size.tiny,
    fontFamily: family.Poppins_Medium,
  },
  socialIconView: {
    flexDirection: 'row',
    // width: WP('45'),
    // justifyContent: 'space-between',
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
  checkBoxStyle: {
    padding: 0,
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
    width: '91%',
  },
  appName: {
    width: WP('40'),
    height: WP('12'),
    resizeMode: 'contain',
    alignSelf: 'center',
    position: 'absolute',
    bottom: 25,
  },
   socialIconStyle: {
    marginHorizontal: WP('2'),
  }
});

export default styles;
