import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../shared/exporter';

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
    marginVertical: HP('10'),
  },
  contentContainerStyle: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    paddingTop: WP('15'),
  },
  imageStyle: {
    width: '85%',
    height: WP('45'),
    borderRadius: 19,
    alignSelf: 'center',
    marginTop: WP('15'),
  },
  descriptionView: {
    paddingHorizontal: WP('10'),
    marginTop: HP('8'),
  },
  titleTxt: {
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.xxlarge,
    color: colors.b1,
    marginBottom: WP('4'),
  },
  subTitleTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.b1,
    marginBottom: WP('4'),
  },
});

export default styles;
