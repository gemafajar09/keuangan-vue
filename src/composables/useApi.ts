import api from '../api/axios';
import { type AxiosRequestConfig, type AxiosResponse } from 'axios';

export function useApi() {

    const get = async <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
        return api.get<T>(url, config);
    };

    const post = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
        return api.post<T>(url, data, config);
    };

    const put = async <T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
        return api.put<T>(url, data, config);
    };

    const del = async <T>(url: string, config?: AxiosRequestConfig): Promise<AxiosResponse<T>> => {
        return api.delete<T>(url, config);
    };

    return {
        get,
        post,
        put,
        del,
        api
    };
}
