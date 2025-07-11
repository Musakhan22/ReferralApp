import {Dimensions, Platform, StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../shared/exporter';

const dim = Dimensions.get('screen');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },

  circleFilled: {
    width: WP('3'),
    height: WP('3'),
    backgroundColor: colors.blue,
    borderRadius: 10,
    marginHorizontal: HP('0.2'),
  },
  circleBorder: {
    width: WP('3'),
    height: WP('3'),
    backgroundColor: colors.white,
    borderRadius: 10,
    borderColor: colors.blue,
    borderWidth: 1,
    marginHorizontal: HP('0.2'),
  },
  paginationView: {
    position: 'absolute',
    bottom: HP('3'),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: WP('6'),
    height: WP('18'),
  },
  forwardBtnStyle: {
    padding: WP('4'),
  },
  iconBtnStyle: {
    width: WP('8'),
    height: WP('8'),
    resizeMode: 'contain',
  },
  heading: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.h5,
    color: colors.black,
    marginTop: HP('5'),
    marginBottom: HP('2'),
  },
  subHeading: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.xsmall,
    color: colors.g1,
  },
  renderTitleView: {
    paddingHorizontal: WP('6'),
    marginTop: HP('3'),
  },
  logoStyle: {
    width: WP('30'),
    height: WP('30'),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
  topView: {
    alignItems: 'center',
    justifyContent: 'space-between',
    flexDirection: 'row',
    paddingHorizontal: WP('6'),
    marginVertical: WP('5'),
  },
  skipBtn: {
    top: -30,
  },
  skipTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g1,
  },
  imageStyle: {
    width: WP('90'),
    height: HP('30'),
    resizeMode: 'contain',
    alignSelf: 'center',
  },
});

export default styles;
