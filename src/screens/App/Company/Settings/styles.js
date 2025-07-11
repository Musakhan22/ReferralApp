import {Platform, StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  mainContaianer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  imageStyle: {
    width: WP('30'),
    height: WP('30'),
    borderRadius: WP('30'),
    backgroundColor: colors.g2,
  },
  subContainer: {
    flexDirection: 'column',
    justifyContent: 'center',
    paddingHorizontal: WP('6'),
    alignItems: 'center',
    paddingVertical: HP('3'),
  },
  contentContainerStyle: {
    paddingVertical: HP('1'),
    justifyContent: 'space-between',
  },
  titleStyle: {
    color: colors.b1,
    fontSize: size.h4,
    fontFamily: family.Poppins_Medium,
    marginTop: WP('3'),
  },
  subtitleStyle: {
    color: colors.black,
    fontSize: size.xxlarge,
    fontFamily: family.Poppins_Regular,
    marginTop: WP('1'),
  },
  bottomTxt: {
    alignSelf: 'center',
    fontSize: size.xxlarge,
    fontFamily: family.Montserrat_Bold,
    color: colors.b2,
    position: 'absolute',
    bottom: 15,
  },
  settingsContainer: {
    backgroundColor: colors.dim_blue,
    borderRadius: 14,
    paddingHorizontal: WP('4'),
  },
  cardIconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
    tintColor: colors.g5,
  },
  cardTitle: {
    color: colors.g5,
    fontSize: size.normal,
    fontFamily: family.Inter_Medium,
  },

  //subscription
  subscriptionView: {
    backgroundColor: colors.b1,
    marginHorizontal: WP('6'),
    marginVertical: WP('2'),
    paddingHorizontal: WP('4'),
    paddingVertical: WP('3'),
    borderRadius: 16,
    shadowColor: Platform.OS === 'ios' ? '#70A5FE' : '#70A5FE',
    shadowOpacity: 0.5,
    shadowOffset: {
      width: 1,
      height: 3,
    },
    shadowRadius: Platform.OS === 'ios' ? 10 : 24,
    elevation: Platform.OS === 'ios' ? 0 : 12,
    borderWidth: 3,
    borderColor: colors.blue,
    flexDirection: 'column',
  },
  subscriptionInfoView: {
    flexDirection: 'row',
  },
  priceTxt: {
    color: colors.white,
    flex: 1,
    fontFamily: family.Montserrat_Bold,
    fontSize: size.h5,
    textAlign: 'right',
  },
  innerView: {
    // width: '80%',
  },
  bulletStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: WP('0.5'),
  },
  dotStyle: {
    backgroundColor: colors.white,
    width: WP('3'),
    height: WP('3'),
    borderRadius: WP('3'),
    marginHorizontal: WP('2'),
  },
  header: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxsmall,
    color: colors.white,
    opacity: 0.5,
    marginVertical: WP('1'),
  },
  subHeader: {
    fontFamily: family.Poppins_Bold,
    fontSize: size.xsmall,
    color: colors.white,
    marginVertical: WP('1'),
  },
  textStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.tiny,
    color: colors.white,
    marginVertical: WP('0.5'),
  },
});

export default styles;
