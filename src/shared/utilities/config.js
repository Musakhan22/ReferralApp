import axios from 'axios';
import {BASE_URL} from '../exporter';
import store from '../../redux/store';

const HTTP_CLIENT = axios.create({
  baseURL: BASE_URL,
});

const initialConfig = () => {
  setupAxios();
};
const setupAxios = () => {
  HTTP_CLIENT.interceptors.request.use(
    config => {
      const {token} = store.getState().auth;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    },
    err => {},
  );
};

export {HTTP_CLIENT, setupAxios, initialConfig};
