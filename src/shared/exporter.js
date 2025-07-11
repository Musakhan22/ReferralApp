export {fcmService} from './utilities/Notification Service/FCMService';
export {localNotificationService} from './utilities/Notification Service/LocalNotificationService';

export {isSubscriptionActive} from './utilities/IapPurchase';

export {appImages, appIcons, appLogos, appSvgs, appJSON} from './theme/assets';

export {colors, colorArray} from './theme/colors';
export {size, family, appRadius} from './theme/sizes';
export {
  WP,
  HP,
  RF,
  scrHeight,
  scrWidth,
  platformOrientedCode,
} from './theme/responsive';

export {
  StatusBarHeight,
  DimensionsWindowHeight,
  DimensionsWindowWidth,
} from './theme/statusBarHeight';

export {setupAxios, HTTP_CLIENT, initialConfig} from './utilities/config';
export {BASE_URL, ENDPOINTS} from './utilities/endpoints';

export {
  checkConnected,
  capitalizeFirstLetter,
  responseValidator,
  checkBrand,
  OnlineStatusProvider,
  useOnlineStatus,
  removeSpecialChar,
} from './utilities/helper';
