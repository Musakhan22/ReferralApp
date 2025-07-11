import React, {Component, useRef} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
} from 'react-native';
import styles from './styles';
import AppIntroSlider from 'react-native-app-intro-slider';
import LinearGradient from 'react-native-linear-gradient';
import {appIcons, appImages, colors, HP} from '../../../shared/exporter';
import {IconButton} from '../../../components';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {Slider} from '../../../shared/utilities/constant';

const WalkThrough = ({navigation}) => {
  const ref = useRef();

  const renderItem = item => {
    return (
      <View style={styles.renderTitleView}>
        <Image source={item?.item?.image} style={styles.imageStyle} />
        <Text style={styles.heading}>{item?.item?.heading}</Text>
        <Text style={styles.subHeading}>{item?.item?.subHeading}</Text>
      </View>
    );
  };

  const renderFooter = item => {
    return (
      <View style={styles.paginationView}>
        <View style={{flexDirection: 'row'}}>
          <TouchableOpacity
            onPress={() => this.slider.goToSlide(0)}
            style={item === 0 ? styles.circleFilled : styles.circleBorder}
          />
          <TouchableOpacity
            onPress={() => this.slider.goToSlide(1)}
            style={item === 1 ? styles.circleFilled : styles.circleBorder}
          />
          <TouchableOpacity
            onPress={() => this.slider.goToSlide(2)}
            style={item === 2 ? styles.circleFilled : styles.circleBorder}
          />
        </View>
        <IconButton
          icon={appIcons.forwardIcon}
          buttonStyle={styles.forwardBtnStyle}
          iconStyle={styles.iconBtnStyle}
          onPress={() => {
            if (item !== 2) {
              this.slider.goToSlide(item + 1);
            } else {
              AsyncStorage.setItem('isRemember', 'true');
              navigation.replace('Auth');
            }
          }}
        />
      </View>
    );
  };
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topView}>
        <Text style={[styles.skipTxt, {color: colors.white}]}>Skip</Text>
        <Image source={appImages.appLogo} style={styles.logoStyle} />
        <TouchableOpacity
          style={styles.skipBtn}
          onPress={() => {
            AsyncStorage.setItem('isRemember', 'true');
            navigation.replace('Auth');
          }}>
          <Text style={styles.skipTxt}>Skip</Text>
        </TouchableOpacity>
      </View>
      <AppIntroSlider
        ref={ref => (this.slider = ref)}
        data={Slider}
        renderItem={renderItem}
        renderPagination={txt => renderFooter(txt)}
      />
    </SafeAreaView>
  );
};

export default WalkThrough;
