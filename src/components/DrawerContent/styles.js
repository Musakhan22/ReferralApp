import {StyleSheet} from 'react-native';
import {colors, Fonts, HP, size, WP} from '../../utilities';

const styles = StyleSheet.create({
  imgStyle: {
    width: HP('5'),
    height: HP('5'),
  },
  renderStyle: {
    padding: HP('5'),
    marginLeft: WP('4'),
  },
  titleStyl: {
    fontFamily: Fonts.Poppins_Regular,
    color: colors.b3,
    fontSize: size.txt14,
    marginLeft: HP('1'),
    marginVertical: HP('1'),
  },
  appName: {
    width: WP('40'),
    height: WP('12'),
    resizeMode: 'contain',
  },
});

export default styles;
