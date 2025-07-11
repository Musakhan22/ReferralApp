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
  contentContainerStyle: {
    // paddingHorizontal: WP('5'),
    marginVertical: WP('6'),
    paddingTop: WP('15'),
    paddingBottom: WP('2'),
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  flatListStyle: {
    overflow: 'visible',
  },
  buttonStyle: {
    alignSelf: 'center',
    width: '70%',
    borderRadius: 10,
    marginTop: HP('2'),
  },
  buttonTitle: {
    fontFamily: family.Poppins_Medium,
    color: colors.white,
    fontSize: size.normal,
  },
  buttonSkipStyle: {
    alignSelf: 'center',
    width: '70%',
    borderRadius: 10,
    marginVertical: HP('2'),
    backgroundColor: colors.white,
  },
  buttonSkipTitle: {
    fontFamily: family.Poppins_Medium,
    color: colors.blue,
    fontSize: size.normal,
  },
  scrollContainer: {
    paddingBottom: WP('5'),
  },
});

export default styles;
