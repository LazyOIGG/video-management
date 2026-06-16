import request from "@/utils/request";

// 获取所有日志
export function getAllLogs() {
  return request.get("/logs");
}

// 获取最近的日志
export function getRecentLogs(count = 50) {
  return request.get("/logs/recent", { params: { count } });
}

// 获取日志数量
export function getLogCount() {
  return request.get("/logs/count");
}

// 清空日志
export function clearLogs() {
  return request.delete("/logs");
}
