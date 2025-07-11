import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  titleStyle: {
    alignSelf: 'center',
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.xxlarge,
    color: colors.b2,
  },
  contentContainerStyle: {
    paddingVertical: WP('2'),
  },
  privacyText: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxsmall,
    color: colors.g12,
  },
  privacyTxtView: {
    paddingHorizontal: WP('8'),
    paddingVertical: WP('4'),
  },
  bulletView: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    paddingVertical: WP('1'),
  },
  dotStyle: {
    width: WP('2'),
    height: WP('2'),
    borderRadius: WP('2'),
    backgroundColor: colors.black,
    marginHorizontal: WP('2'),
    margin: WP('2'),
  },
  coloredText: {
    color: colors.turquoise,
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
    textDecorationLine: 'underline',
  },
  textStyle: {
    color: colors.black,
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    marginVertical: WP('2'),
  },
  blackText: {
    color: colors.black,
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
  },
  greyText: {
    color: colors.g5,
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
  },
});

export default styles;
