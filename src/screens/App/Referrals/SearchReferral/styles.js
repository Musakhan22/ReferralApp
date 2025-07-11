import {StyleSheet} from 'react-native';
import {colors, HP, WP, size, family} from '../../../../shared/exporter';

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerStyle: {
    paddingTop: HP('3'),
  },
  searchIconStyle: {
    height: WP('7'),
    width: WP('7'),
    resizeMode: 'contain',
    tintColor: colors.black,
  },
  closeIconStyle: {
    height: WP('6'),
    width: WP('6'),
    resizeMode: 'contain',
  },
  inputContainerStyle: {
    width: '95%',
    alignSelf: 'center',
    borderRadius: 15,
    height: WP('12.5'),
    marginVertical: HP('1'),
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.g2,
    borderBottomWidth: 1,
  },
  flatlistStyle: {
    alignSelf: 'flex-start',
    width: '100%',
  },
  scrollStyle: {
    width: '100%',
    marginBottom: 10,
  },
  scrollViewStyle: {},
  btnStyle: {
    marginHorizontal: WP('4'),
    marginVertical: HP('2'),
    borderRadius: 4,
  },
  loadMoreBtn: {
    alignSelf: 'center',
    paddingHorizontal: WP('5'),
    paddingVertical: WP('2'),
  },
  contentContainerStyle: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '90%',
  },
  subTitleTxt: {
    fontSize: size.normal,
    fontFamily: family.Poppins_Medium,
    color: colors.b2,
    paddingHorizontal: WP('6'),
    paddingTop: HP('2'),
  },
  appHeaderTitle: {
    fontSize: size.h5,
    fontFamily: family.Montserrat_Medium,
    color: colors.g5,
  },
  headerContainerStyle: {
    paddingVertical: HP('0.5'),
  },
  flatListView: {
    // height: HP('60'),
    paddingBottom: HP('15'),
  },
});

export default styles;
