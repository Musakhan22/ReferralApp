import {StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  headerTitle: {
    fontFamily: family.Poppins_Medium,
    fontSize: size.h5,
    color: colors.g5,
  },
  headerTitleIcon: {
    width: WP('5'),
    height: WP('5'),
    resizeMode: 'contain',
  },
  headerContentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: ' 90%',
    paddingVertical: HP('1'),
  },
  partnerContainerStyle: {
    marginHorizontal: WP('5'),
    marginVertical: WP('2'),
  },
  loadMoreBtn: {
    alignSelf: 'center',
    marginVertical: HP('2'),
    paddingHorizontal: WP('5'),
    paddingVertical: WP('2'),
  },
  flatlistStyle: {
    marginTop: HP('3'),
  },
});

export default styles;
