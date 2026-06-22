import request from "@/utils/request";

// 获取所有影视列表
export function listVideos() {
  return request.get("/videos");
}

// 获取影视详情
export function getVideo(id) {
  return request.get(`/videos/${id}`);
}

// 创建影视内容
export function createVideo(data) {
  return request.post("/videos", data);
}

// 更新影视内容
export function updateVideo(id, data) {
  return request.put(`/videos/${id}`, data);
}

// 删除影视内容
export function deleteVideo(id) {
  return request.delete(`/videos/${id}`);
}

// 根据类型获取影视列表
export function listVideosByType(videoType) {
  return request.get(`/videos/type/${videoType}`);
}

// 根据状态获取影视列表
export function listVideosByStatus(status) {
  return request.get(`/videos/status/${status}`);
}

// 搜索影视（按标题）
export function searchByTitle(keyword) {
  return request.get("/videos/search/title", { params: { keyword } });
}

// 搜索影视（按导演）
export function searchByDirector(keyword) {
  return request.get("/videos/search/director", { params: { keyword } });
}

// 搜索影视（按演员）
export function searchByActors(keyword) {
  return request.get("/videos/search/actors", { params: { keyword } });
}

// 获取热门影视
export function getHotVideos(limit = 10) {
  return request.get("/videos/hot", { params: { limit } });
}

// 获取高分影视
export function getTopRatedVideos(limit = 10) {
  return request.get("/videos/top-rated", { params: { limit } });
}

// 获取免费影视
export function getFreeVideos() {
  return request.get("/videos/free");
}

// 更新影视状态（管理员）
export function updateVideoStatus(id, status) {
  return request.put(`/videos/${id}/status`, null, { params: { status } });
}

// 上传视频文件（管理员）
export function uploadVideo(file) {
  const formData = new FormData();
  formData.append('file', file);
  return request.post("/videos/upload", formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
}
