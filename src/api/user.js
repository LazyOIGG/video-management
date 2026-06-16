import request from "@/utils/request";

// 用户登录
export function login(data) {
  return request.post("/users/login", data);
}

// 用户注册
export function register(data) {
  return request.post("/users/register", data);
}

// 获取用户信息
export function getUser(id) {
  return request.get(`/users/${id}`);
}

// 根据用户名获取用户信息
export function getUserByUsername(username) {
  return request.get(`/users/username/${username}`);
}

// 更新用户信息
export function updateUser(id, data) {
  return request.put(`/users/${id}`, data);
}

// 开通VIP
export function openVip(id, vipLevel) {
  return request.post(`/users/${id}/vip`, null, { params: { vipLevel } });
}
