import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  contentContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
  },
  txtStyle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
    color: colors.g5,
    marginHorizontal: WP('6'),
    marginVertical: HP('2'),
  },
  coloredTxtStyle: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
    color: colors.blue,
    marginHorizontal: WP('6'),
    marginVertical: HP('2'),
    textDecorationLine: 'underline',
  },
  imageStyle: {
    width: WP('15'),
    height: WP('15'),
    resizeMode: 'contain',
  },
  subContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: WP('45'),
    height: WP('45'),
    marginBottom: HP('20'),
    marginTop: HP('5'),
    borderRadius: 200,
    borderColor: colors.g7,
    borderWidth: 1,
  },
  btnStyle: {
    alignSelf: 'center',
    borderRadius: 4,
  },
  btnTxtStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
  },
  appHeaderTitle: {
    fontSize: size.h5,
    fontFamily: family.Montserrat_Medium,
    color: colors.g5,
  },
  headerContainerStyle: {
    paddingVertical: HP('0.5'),
  },
  subTitleStyle: {
    fontSize: size.tiny,
    fontFamily: family.Poppins_Medium,
    color: colors.g7,
  },
  initialsView: {
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: WP('45'),
    height: WP('45'),
    marginTop: HP('5'),
    borderRadius: WP('45'),
    backgroundColor: colors.g2,
  },
  initialTxt: {
    fontSize: size.xhuge,
    fontFamily: family.Poppins_SemiBold,
    color: colors.g1,
  },
  nameTxt: {
    fontSize: size.large,
    fontFamily: family.Poppins_Medium,
    color: colors.g5,
    alignSelf: 'center',
    marginTop: HP('2'),
    marginBottom: HP('18'),
  },
});

export default styles;
