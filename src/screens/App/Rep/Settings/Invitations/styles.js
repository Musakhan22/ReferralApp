import {StyleSheet} from 'react-native';
import {colors, family, size, WP} from '../../../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  titleStyle: {
    alignSelf: 'center',
    fontFamily: family.Karla_Bold,
    fontSize: size.h5,
  },
  contentContainerStyle: {
    width: '92%',
  },
  containerStyle: {
    paddingVertical: WP('1'),
    marginBottom: WP('4'),
  },
  flatListContentContainer: {
    paddingBottom: WP('12'),
  },
});

export default styles;
