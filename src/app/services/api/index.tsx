import React, {FC, PropsWithChildren, useContext, useEffect} from 'react';
import axios, {AxiosInstance, AxiosRequestConfig} from 'axios';
import Config from 'react-native-config';

import AsyncStore from '../asyncStorage';
import PeerlyAsyncStore from '../../Peerly/services/peerlyAsyncStorage';
import UserContext from '../../context/user.context';
import {googleSignOut} from '../auth/google.auth';

export const axiosInstance: AxiosInstance = axios.create({
  baseURL: Config.API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const Interceptor: FC<PropsWithChildren> = ({children}) => {
  const [, setUserContext] = useContext(UserContext);

  useEffect(() => {
    const instance = axiosInstance.interceptors.response.use(
      response => {
        return response;
      },
      async error => {
        const isTokenInvalid =
          error.response?.status === 401 &&
          String(error.response?.data?.message ?? '')
            .toLowerCase()
            .includes('invalid token');

        if (isTokenInvalid) {
          await AsyncStore.removeItem(AsyncStore.AUTH_TOKEN_KEY);
          await AsyncStore.removeItem(AsyncStore.USER_DATA);
          await PeerlyAsyncStore.removeItem(
            PeerlyAsyncStore.PEERLY_AUTH_TOKEN_KEY,
          );
          await googleSignOut();
          setUserContext(null);
        }

        return Promise.reject(error);
      },
    );

    return () => axiosInstance.interceptors.response.eject(instance);
  }, [setUserContext]);

  return <>{children}</>;
};

export const apiCall = async <T, D>(config: AxiosRequestConfig<T>) => {
  const authToken = await AsyncStore.getItem(AsyncStore.AUTH_TOKEN_KEY);

  const authorizationHeader = authToken;

  if (config.headers) {
    config.headers.Authorization = authorizationHeader;
  } else {
    config.headers = {
      Authorization: authorizationHeader,
    };
  }
  const response = await axiosInstance.request<D>(config);

  return response;
};

// Log Axios Request response for debugging
// axiosInstance.interceptors.request.use(request => { console.log( '[API Request]', request.method, request.url, JSON.stringify(request.data),); return request; });
// axiosInstance.interceptors.response.use( response => { console.log( '[API Response]', response.status, response.config.url, JSON.stringify(response.data),); return response; }, error => { if (error.response) { console.log( '[API Response]', error.response.status, error.response.config.url, JSON.stringify(error.response?.data),); return Promise.reject(error); } },);
