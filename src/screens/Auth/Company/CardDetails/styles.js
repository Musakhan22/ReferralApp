import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerStyle: {
    paddingTop: HP('3'),
  },
  buttonStyle: {
    alignSelf: 'center',
    width: '70%',
    borderRadius: 10,
    marginTop: HP('4'),
  },
  buttonTitle: {
    fontFamily: family.Poppins_Medium,
    color: colors.white,
    fontSize: size.normal,
  },
  rightIconStyle: {
    width: WP('8'),
    height: WP('8'),
    resizeMode: 'contain',
  },
  containerStyle: {
    paddingHorizontal: WP('6'),
  },
  inputContainerStyle: {
    paddingHorizontal: WP('3'),
    height: WP('12'),
  },
  inputStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    color: colors.black,
  },
  contStyle: {
    width: '40%',
    paddingHorizontal: 0,
  },
  inputContStyle: {
    paddingHorizontal: WP('2'),
    height: WP('12'),
  },
  inputStyl: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    color: colors.black,
  },
  labelStyle: {
    fontFamily: family.Poppins_Medium,
    fontWeight: '500',
    fontSize: size.tiny,
    color: colors.g5,
    paddingVertical: WP('1'),
    marginLeft: 0,
  },
  cardView: {
    flexDirection: 'row',
    paddingHorizontal: WP('6'),
    justifyContent: 'space-between',
  },
  checkIconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  checkBoxStyle: {
    padding: 0,
  },
  checkboxView: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: WP('4'),
    paddingVertical: HP('2'),
  },
  rememberTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    color: colors.b2,
  },
  dividerStyle: {
    marginHorizontal: WP('6'),
  },
  orTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    color: colors.g7,
    alignSelf: 'center',
    paddingVertical: WP('2'),
  },
  iconBtnStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '30%',
    borderRadius: 5,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.black,
    marginHorizontal: WP('2'),
  },
  iconTitle: {
    marginLeft: WP('1'),
    fontSize: size.large,
  },
  iconTitleGray: {
    marginLeft: WP('1'),
    fontSize: size.large,
    color: colors.g1,
  },
  appleIconStyle: {
    width: WP('3.5'),
    height: WP('3.5'),
    resizeMode: 'contain',
    tintColor: colors.black,
  },
  googleIconStyle: {
    width: WP('3.5'),
    height: WP('3.5'),
    resizeMode: 'contain',
  },
  payButtonStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: WP('2'),
  },
  contentContainerStyle: {
    paddingBottom: WP('5'),
  },
});

export default styles;
