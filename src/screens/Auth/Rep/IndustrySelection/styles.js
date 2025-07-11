import {StyleSheet} from 'react-native';
import {colors, HP, WP} from '../../../../shared/exporter';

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
    tintColor: colors.blue,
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
  },
  flatlistStyle: {
    alignSelf: 'flex-start',
    width: '100%',
  },
  scrollStyle: {
    width: '100%',
  },
  scrollViewStyle: {},
  btnStyle: {
    marginHorizontal: WP('4'),
    marginVertical: HP('5'),
  },
  loadMoreBtn: {
    alignSelf: 'center',
    marginBottom: HP('2'),
    paddingHorizontal: WP('5'),
    paddingVertical: WP('2'),
  },
  flatListView: {
    height: HP('60'),
  },
});

export default styles;
