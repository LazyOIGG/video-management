import request from "@/utils/request";

// 播放视频
export function playVideo(data) {
  return request.post("/play", null, {
    params: {
      videoId: data.videoId,
      userId: data.userId,
      episode: data.episode,
      progress: data.progress,
    },
  });
}

// 获取用户的播放历史
export function getPlayHistory(userId) {
  return request.get(`/play/history/${userId}`);
}
