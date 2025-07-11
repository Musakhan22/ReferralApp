import {Dimensions, StyleSheet} from 'react-native';
import {colors, HP, WP, size, family} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  containerStyle: {
    justifyContent: 'flex-start',
    paddingVertical: HP('1.5'),
  },
  imageStyle: {
    width: WP('30'),
    height: WP('30'),
    borderRadius: WP('30'),
    borderWidth: 1,
    borderColor: colors.g7,
    backgroundColor: colors.g2,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: HP('4'),
  },
  tagsView: {
    flexDirection: 'row',
  },
  tagContainer: {
    backgroundColor: colors.g9,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: WP('2'),
    paddingVertical: WP('1.2'),
    marginHorizontal: WP('1.5'),
    borderColor: colors.blue,
    borderWidth: 1,
    borderRadius: 19,
  },
  tagContainerSelected: {
    backgroundColor: colors.blue_opac22,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    paddingHorizontal: WP('2'),
    paddingVertical: WP('1.8'),
    marginHorizontal: WP('1.5'),
    borderWidth: 0,
    borderRadius: 19,
  },
  tagTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.blue,
  },
  inputContainer: {
    width: '92%',
    marginVertical: WP('1.5'),
  },
  inputContainerStyle: {
    paddingHorizontal: 0,
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderColor: colors.g6,
    borderRadius: 0,
  },
  inputStyle: {
    fontFamily: family.Inter_Medium,
    color: colors.g5,
    fontSize: size.normal,
  },
  labelStyle: {
    fontFamily: family.Inter_Light,
    color: colors.g6,
    fontWeight: 'normal',
    fontSize: size.xsmall,
  },
  buttonStyle: {
    borderRadius: 4,
    marginTop: WP('1'),
  },
  nameText: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.h5,
    color: colors.b1,
    marginTop: WP('2'),
  },
  professionTxt: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.xxlarge,
    color: colors.black,
  },
  heading: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxlarge,
    color: colors.b1,
    alignSelf: 'flex-start',
    paddingHorizontal: WP('7'),
  },
  flatListStyle: {
    paddingVertical: WP('4'),
  },
  buttonStyle: {
    borderRadius: 4,
    marginTop: WP('4'),
  },
  buttonBorderStyle: {
    borderRadius: 10,
    marginTop: WP('3'),
    borderColor: colors.red,
    borderWidth: 1,
  },
  titleStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
  },
  coloredTitle: {
    color: colors.red,
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
  },
  flatlistContainer: {
    width: Dimensions.get('screen').width,
  },
  bioText: {
    padding: WP('4'),
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g12,
  },
  bioTextView: {
    borderColor: colors.g19,
    borderWidth: 1,
    borderRadius: 6,
    marginHorizontal: WP('6'),
    marginVertical: WP('4'),
    width: '90%',
  },
  imageView: {
    width: '90%',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  iconsStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
  },
  optionsButton: {
    padding: WP('5'),
    right: 0,
    position: 'absolute',
  },
});

export default styles;
