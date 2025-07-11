import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: ' 92%',
    paddingVertical: HP('1'),
  },
  headerRightIconButton: {
    borderWidth: 0,
  },
  labelStyle: {
    fontFamily: family.Inter_ExtraLight,
    color: colors.g6,
    marginLeft: HP('0.8'),
    fontWeight: 'normal',
  },
  headerTitle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.h5,
    color: colors.g5,
  },
  inputContinerStyle: {
    backgroundColor: colors.white,
    borderBottomColor: colors.g6,
    borderBottomWidth: 1,
    paddingHorizontal: 0,
  },
  inputStyle: {
    paddingHorizontal: HP('1'),
    color: colors.b2,
    fontFamily: family.Inter_Medium,
    fontSize: size.normal,
  },
  containerStyle: {
    paddingVertical: HP('2'),
    marginHorizontal: WP('2.5'),
    justifyContent: 'center',
    width: '95%',
  },
  headerTitleIcon: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  buttonStyle: {
    alignSelf: 'center',
    marginVertical: HP('10'),
  },
  imageContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: HP('2'),
  },
  fullNameStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.b3,
    marginVertical: WP('2'),
  },
  imageView: {
    borderColor: colors.blue,
    borderWidth: 4,
    width: WP('40'),
    height: WP('40'),
    borderRadius: WP('40'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  imagestyle: {
    width: WP('35'),
    height: WP('35'),
    borderRadius: WP('35'),
    backgroundColor: colors.g2,
  },
  iconStyle: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  cameraBtn: {
    backgroundColor: colors.blue,
    borderRadius: WP('10'),
    width: WP('10'),
    height: WP('10'),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    bottom: WP('14'),
    right: WP('30'),
  },
});

export default styles;
