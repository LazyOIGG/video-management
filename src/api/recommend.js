import request from "@/utils/request";

// 根据策略类型获取推荐列表
export function getRecommend(strategyType, userId, limit = 10) {
  const params = { limit };
  if (userId) params.userId = userId;
  return request.get(`/recommend/${strategyType}`, { params });
}

// 获取综合推荐列表
export function getComprehensiveRecommend(userId, limit = 10) {
  const params = { limit };
  if (userId) params.userId = userId;
  return request.get("/recommend/comprehensive", { params });
}

// 获取所有支持的推荐策略类型
export function getStrategies() {
  return request.get("/recommend/strategies");
}
