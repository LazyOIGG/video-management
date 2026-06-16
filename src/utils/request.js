import axios from "axios";
import { ElMessage } from "element-plus";

const request = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

// 请求拦截器：自动携带 token
request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = "Bearer " + token;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// 响应拦截器：统一处理 ApiResponse
request.interceptors.response.use(
  (response) => {
    const res = response.data;

    // 成功返回 data
    if (res.code === 0) {
      return res.data;
    }

    // 失败统一提示
    ElMessage.error(res.msg || "请求失败");
    return Promise.reject(res.msg);
  },
  (error) => {
    // 网络/服务器错误处理
    ElMessage.error(error.message || "网络异常");
    return Promise.reject(error);
  }
);

export default request;
