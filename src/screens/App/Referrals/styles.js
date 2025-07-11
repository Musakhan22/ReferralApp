import {StyleSheet, Dimensions} from 'react-native';
import {colors, family, HP, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  containerStyle: {
    paddingVertical: WP('2'),
    paddingHorizontal: WP('4'),
    justifyContent: 'space-between',
  },
  contentContainerStyle: {
    alignItems: 'center',
    width: '80%',
  },
  dropStyle: {
    borderColor: colors.g2,
    borderRadius: 9,
    marginHorizontal: WP('5'),
    paddingHorizontal: WP('5'),
    paddingVertical: WP('1'),
    borderWidth: 1,
    marginVertical: WP('4'),
  },
  selectTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.g5,
  },
  itemStyle: {
    backgroundColor: colors.white,
    paddingHorizontal: WP('2'),
    paddingVertical: WP('2'),
  },
  textItemStyle: {
    fontFamily: family.Poppins_Regular,
    fontSize: size.normal,
    color: colors.g5,
  },
  imageStyle: {
    width: WP('60'),
    height: WP('60'),
    alignSelf: 'center',
    resizeMode: 'contain',
  },
  noReferralView: {
    alignItems: 'center',
    flex: 0.8,
    justifyContent: 'center',
  },
  buttonStyle: {
    borderRadius: 4,
    marginVertical: HP('8'),
  },
  noReferralTxt: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.normal,
    color: colors.g5,
    textAlign: 'center',
  },
  flatListContainer: {
    paddingBottom: HP('5'),
  },
  iconStyle: {
    width: WP('6'),
    height: WP('6'),
    resizeMode: 'contain',
  },
  referralBtnView: {
    flexDirection: 'column',
    paddingHorizontal: WP('6'),
  },
  topBtnStyle: {
    paddingBottom: WP('2'),
    paddingHorizontal: WP('1'),
    marginHorizontal: WP('1'),
  },
  tagContainer: {
    borderWidth: 0,
    backgroundColor: colors.blue2,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: WP('2'),
    paddingVertical: WP('1'),
    borderRadius: WP('3'),
    height: WP('6'),
    flexDirection: 'row',
    margin: WP('1'),
  },
  rightIconStyle: {
    marginHorizontal: 0,
    tintColor: colors.white,
    marginLeft: WP('0.5'),
  },
  tagTxtStyle: {
    color: colors.white,
    fontFamily: family.Poppins_SemiBold,
    fontSize: size.xxtiny,
  },
  contentContainer: {
    paddingVertical: HP('1'),
    justifyContent: 'space-between',
  },
  tagView: {
    flexWrap: 'wrap',
    flexDirection: 'row',
  },
});

export default styles;
