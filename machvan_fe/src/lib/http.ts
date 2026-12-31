import axios from 'axios';
import { apiConfig } from '@/config/api.config';

export const http = axios.create({
  baseURL: apiConfig.baseUrl,
  timeout: apiConfig.timeoutMs,
  withCredentials: true,
});
