import request from "@/utils/request";

// 收藏影视
export function addFavorite(userId, videoId) {
  return request.post("/favorites", null, { params: { userId, videoId } });
}

// 取消收藏
export function removeFavorite(userId, videoId) {
  return request.delete("/favorites", { params: { userId, videoId } });
}

// 获取用户的收藏列表
export function getFavoritesByUser(userId) {
  return request.get(`/favorites/user/${userId}`);
}

// 检查是否已收藏
export function checkFavorite(userId, videoId) {
  return request.get("/favorites/check", { params: { userId, videoId } });
}
