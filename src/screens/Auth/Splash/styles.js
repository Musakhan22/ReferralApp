import {Platform, StyleSheet} from 'react-native';
import {colors, family, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  txtStyle: {
    color: colors.b2,
    fontSize: size.xxlarge,
    fontFamily: family.Montserrat_Bold,
  },
  logoStyle: {
    width: WP('50'),
    height: WP('50'),
    resizeMode: 'contain',
  },
});

export default styles;
