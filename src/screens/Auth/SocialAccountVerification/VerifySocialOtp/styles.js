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
  scrollViewStyle: {
    alignItems: 'center',
    flex: 1,
    padding: WP('3'),
  },
  scrollStyle: {
    width: '100%',
    paddingTop: HP('2'),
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
  otpInputBox: {},
  otpInput: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  cell: {
    height: WP('15'),
    width: WP('15'),
    margin: WP('2.5'),
    alignItems: 'center',
    borderBottomColor: colors.b2,
    borderBottomWidth: 1,
    marginTop: HP('5'),
    justifyContent: 'center',
  },
  txtStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.b2,
    textAlign: 'center',
  },
  coloredTxtStyle: {
    color: colors.blue,
    fontSize: size.xsmall,
    fontFamily: family.Poppins_SemiBold,
    textDecorationLine: 'underline',
    paddingRight: WP('8'),
    paddingVertical: HP('2'),
    alignSelf: 'flex-end',
  },
  separator: {
    borderBottomWidth: 1,
    width: '60%',
    borderBottomColor: colors.g29,
  },
  resendText: {
    color: colors.red,
    fontFamily: family.Poppins_Regular,
    fontSize: size.tiny,
  },
  aiRow: {
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  digitalStyle: {
    backgroundColor: colors.white,
  },
  otpView: {
    alignSelf: 'center',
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
