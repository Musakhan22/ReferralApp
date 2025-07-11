import {Dimensions, Platform, StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  mainContaianer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  cardView: {
    alignItems: 'center',
    paddingTop: HP('1'),
  },
  innerCardView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: WP('5'),
    paddingVertical: HP('1'),
  },
  partnerText: {
    fontSize: size.xxlarge,
    fontFamily: family.Poppins_Medium,
    color: colors.b1,
    paddingVertical: HP('1'),
  },
  partnerView: {
    paddingHorizontal: WP('5'),
    justifyContent: 'space-between',
    alignItems: 'center',
    flexDirection: 'row',
  },
  tagContainer: {
    backgroundColor: colors.blue,
    borderRadius: 20,
    borderWidth: 0,
    paddingHorizontal: WP('5'),
    paddingVertical: WP('1.5'),
  },
  tagTxt: {
    color: colors.white,
    fontSize: size.tiny,
    fontFamily: family.Poppins_Medium,
  },
  nothingView: {
    alignItems: 'center',
    justifyContent: 'center',
    alignContent: 'center',
    flex: 1,
  },
  iconStyle: {
    width: HP('16'),
    height: HP('16'),
    resizeMode: 'contain',
  },
  searchIconStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
  },
  nothingText: {
    fontFamily: family.Inter_Medium,
    fontSize: size.xxlarge,
    color: colors.g11,
  },
  partnerContainerStyle: {
    marginHorizontal: WP('5'),
    marginVertical: WP('2'),
  },
  contentContainerStyle: {
    paddingVertical: HP('1'),
    justifyContent: 'space-between',
  },
  flatListContainer: {
    flex: 1,
  },

  //tab styling
  tabTextStyle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.xxlarge,
    color: colors.g5,
  },
  buttonIconStyle: {
    width: WP('3'),
    height: WP('3'),
    resizeMode: 'contain',
  },
  buttonStyle: {
    right: Platform.OS === 'ios' ? WP('-15') : WP('-14'),
    position: 'absolute',
    padding: WP('4'),
  },
  activeContainer: {
    backgroundColor: colors.white,
    marginVertical: WP('1'),
    marginHorizontal: WP('1.5'),
    borderRadius: 8,
    paddingHorizontal: WP('3'),
    paddingVertical: WP('1'),
    left: 1,
  },
  textContainer: {
    paddingVertical: WP('2'),
    borderBottomRightRadius: 8,
    borderTopRightRadius: 8,
    backgroundColor: colors.g15,
    paddingHorizontal: WP('3'),
    left: -5,
  },
  textContainer2: {
    paddingVertical: WP('2'),
    borderBottomLeftRadius: 8,
    borderTopLeftRadius: 8,
    backgroundColor: colors.g15,
    paddingHorizontal: WP('3'),
    left: 5,
  },
  tabContainer: {
    width: '100%',
    alignItems: 'center',
    paddingVertical: WP('3'),
    backgroundColor: colors.white,
    justifyContent: 'center',
    overflow: 'visible',
  },
  tabWrapperStyle: {
    backgroundColor: colors.g15,
    borderRadius: 8,
  },

  teamContainerStyle: {
    marginHorizontal: WP('4'),
  },
  inputContainer: {
    paddingHorizontal: WP('4'),
  },
  inputContainerStyle: {
    backgroundColor: colors.g15,
    marginHorizontal: WP('1'),
    borderRadius: 11,
    height: WP('12'),
  },
});

export default styles;
