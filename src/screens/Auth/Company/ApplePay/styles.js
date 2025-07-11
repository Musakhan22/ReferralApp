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
  iconStyle: {
    width: WP('7'),
    height: WP('7'),
    resizeMode: 'contain',
    tintColor: colors.black,
  },
  iconView: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: WP('6'),
    marginBottom: WP('3'),
  },
  payTxt: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.xxxtitle,
    color: colors.black,
    marginLeft: WP('1'),
  },
  buttonStyle: {
    width: '30%',
    paddingVertical: WP('3'),
  },
  bottomView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: WP('6'),
    position: 'absolute',
    bottom: HP('10'),
    width: '100%',
  },
  titleStyle: {
    fontFamily: family.Montserrat_SemiBold,
    fontSize: size.normal,
    color: colors.g5,
  },
});

export default styles;
