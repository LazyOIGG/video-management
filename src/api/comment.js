import request from "@/utils/request";

// 获取所有评论（管理员）
export function getAllComments() {
  return request.get("/comments");
}

// 发表评论
export function createComment(userId, data) {
  return request.post("/comments", data, { params: { userId } });
}

// 删除评论
export function deleteComment(id, userId) {
  return request.delete(`/comments/${id}`, { params: { userId } });
}

// 获取影视的评论列表
export function getCommentsByVideo(videoId) {
  return request.get(`/comments/video/${videoId}`);
}

// 获取用户的评论列表
export function getCommentsByUser(userId) {
  return request.get(`/comments/user/${userId}`);
}

// 审核评论（管理员）
export function reviewComment(id, status) {
  return request.put(`/comments/${id}/review`, null, { params: { status } });
}

// 点赞评论
export function likeComment(id) {
  return request.post(`/comments/${id}/like`);
}
