import {Platform, StyleSheet} from 'react-native';
import {colors, family, HP, size, WP} from '../../../shared/exporter';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
    alignItems: 'center',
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
  imageStyle: {
    width: WP('70'),
    height: HP('20'),
    resizeMode: 'contain',
  },
  heading: {
    textAlign: 'center',
    fontFamily: family.Poppins_Medium,
    fontSize: size.xsmall,
    color: colors.g1,
    marginVertical: WP('1'),
  },
  contentContainerFL: {
    backgroundColor: colors.white,
    borderRadius: 8,
    shadowColor: Platform.OS === 'ios' ? '#00000080' : '#000000',
    shadowOpacity: 0.3,
    shadowOffset: {
      width: 1,
      height: 2,
    },
    shadowRadius: Platform.OS === 'ios' ? 4 : 24,
    elevation: Platform.OS === 'ios' ? 0 : 12,
    marginTop: WP('8'),
    marginHorizontal: WP('2'),
  },
});

export default styles;
