import request from "@/utils/request";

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

// ========== 管理员评论 API ==========

// 获取所有评论列表（管理员）
export function getAllComments() {
  return request.get("/comments/admin/all");
}

// 获取待审核评论列表（管理员）
export function getPendingComments() {
  return request.get("/comments/admin/pending");
}

// 获取已拒绝评论列表（管理员）
export function getRejectedComments() {
  return request.get("/comments/admin/rejected");
}

// 获取待审核和已拒绝评论列表（管理员）
export function getReviewList() {
  return request.get("/comments/admin/review-list");
}

// 获取待审核评论数量（管理员）
export function getPendingCount() {
  return request.get("/comments/admin/pending/count");
}

// 获取已拒绝评论数量（管理员）
export function getRejectedCount() {
  return request.get("/comments/admin/rejected/count");
}

// 批量审核评论（管理员）
export function batchReview(commentIds, status) {
  return request.post("/comments/admin/batch-review", null, { params: { commentIds, status } });
}
