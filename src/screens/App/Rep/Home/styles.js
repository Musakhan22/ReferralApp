import {Dimensions, StyleSheet} from 'react-native';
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
    // alignItems: 'center',
    // justifyContent: 'center',
    flex: 1,
    backgroundColor: 'red',
    // alignSelf: 'center',
  },
});

export default styles;
