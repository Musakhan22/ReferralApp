import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentContainerStyle: {
    paddingVertical: HP('1'),
    justifyContent: 'space-between',
  },
  contentStyle: {
    alignItems: 'center',
  },
  heading: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxlarge,
    color: colors.g5,
    marginVertical: WP('4'),
  },
  subHeading: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.g1,
    marginVertical: WP('2'),
  },
  inviteTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g5,
    marginTop: WP('4'),
    marginBottom: WP('1'),
  },
  labelStyle: {
    fontWeight: '400',
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.g1,
    marginLeft: 0,
    marginVertical: WP('2'),
  },
  containerStyle: {
    paddingHorizontal: 0,
  },
  inputContainerStyle: {
    paddingHorizontal: 0,
    backgroundColor: colors.white,
    height: WP('12'),
    borderColor: colors.g13,
    borderWidth: 1,
    borderBottomWidth: 1,
  },
  inputContainerStyleTitle: {
    paddingHorizontal: 0,
    backgroundColor: colors.white,
    height: WP('10'),
  },
  inputStyle: {
    paddingHorizontal: WP('3'),
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g5,
  },
  scrollContainer: {
    paddingHorizontal: WP('6'),
    flexGrow: 1,
  },
  dividerStyle: {
    marginBottom: WP('5'),
  },
  buttonStyle: {
    alignSelf: 'center',
    width: '100%',
    marginTop: HP('15'),
  },
  alertTxt: {
    fontFamily: family.Poppins_Regular,
    color: colors.g1,
    fontSize: size.xtiny,
  },
});

export default styles;
