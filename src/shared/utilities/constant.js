import { Platform } from 'react-native';
import {appIcons, appImages} from '../exporter';

const ANDROID = Platform.OS === 'android';
const IOS = Platform.OS === 'ios';
const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
const web_client_id = '';
export const video_url = '';
const swipe_config = {
  velocityThreshold: 0.3,
  directionalOffsetThreshold: 80,
};
let image_options = {
  title: 'Select Avatar',
  customButtons: [{name: 'fb', title: 'Choose Photo from Facebook'}],
  storageOptions: {
    skipBackup: true,
    path: 'images',
  },
};
const stripe_publishableKey = '';
const profile_uri = '';

const App_Name = 'Referral Pro';


//TODO: UPDATE APP VERSION AND BUILD BEFORE GOING TO PRODUCTION
let APP_VERSION = '';
let APP_BUILD = '';

if (Platform.OS === 'android') {
  // APP_VERSION = '';
  APP_VERSION = '';
  APP_BUILD = '';
} else if (Platform.OS === 'ios') {
  APP_VERSION = '';
  // APP_VERSION = '7.3.5';
  APP_BUILD = '';
}


const notification = [];

const dropDownOptions = [
  {
    id: 0,
    label: 'Sent Referrals',
  },
  {
    id: 1,
    label: 'Received Referrals',
  },
];

const notifications = [];

const subscriptionPlanPoints = [
  'Create Teams',
  'Manage Referrals',
  'Manage Members',
  '1000+ Referrals',
  'Customer Support',
];

const default_img =
  'https://i1.sndcdn.com/avatars-000439901343-0dng23-t500x500.jpg';

const paymentDetails = [
  {id: 0, title: 'Plan Price', amount: '$49'},
  {id: 1, title: 'GST', amount: '3%'},
  {id: 2, title: 'Tax', amount: '$2'},
  {id: 3, title: 'Total Amount', amount: '$53'},
];

const PlaceholderCount = [
  {id: 0},
  {id: 1},
  {id: 2},
  {id: 3},
  {id: 4},
  {id: 5},
  {id: 6},
  {id: 7},
  {id: 8},
  {id: 9},
  {id: 10},
];

const serviceAreas = [
  {
    id: 0,
    label: 'World Wide',
  },
];

const Slider = [
  {
    id: 0,
    heading: 'Heading 1',
    subHeading: 'Feature Details',
    image: appImages.walkthrough_1,
  },
  {
    id: 2,
    heading: 'Heading 2',
    subHeading: 'Feature Details',
    image: appImages.walkthrough_2,
  },
  {
    id: 3,
    heading: 'Heading 3',
    subHeading: 'Feature Details',
    image: appImages.walkthrough_3,
  },
];

export const inviteVia = [
  {
    id: 0,
    title: 'Facebook',
    icon: appImages.facebook,
  },
  {
    id: 1,
    title: 'Twitter',
    icon: appImages.twitter,
  },
  {
    id: 2,
    title: 'Instagram',
    icon: appImages.instagram,
  },
  {
    id: 3,
    title: 'Contacts',
    icon: appImages.contacts,
  },
];

const perks = [
  {
    id: 0,
    title: 'Free 1 Month',
  },
  {
    id: 1,
    title: '1 Company',
  },
  {
    id: 2,
    title: 'All Functionallity Work',
  },
  {
    id: 3,
    title: 'Unlimited Refer',
  },
];

export {
  ANDROID,
  IOS,
  APP_BUILD,
  APP_VERSION,
  emailRegex,
  web_client_id,
  notification,
  swipe_config,
  image_options,
  profile_uri,
  App_Name,
  dropDownOptions,
  default_img,
  notifications,
  subscriptionPlanPoints,
  PlaceholderCount,
  serviceAreas,
  Slider,
  perks,
};
