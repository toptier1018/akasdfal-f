/**
 * 유튜브 영상 관련 React Query 훅
 */

import { useQuery } from "@tanstack/react-query";
import { getVideoById } from "@/services/youtube.service";
import { YouTubeVideo } from "@/types/youtube";

/**
 * 채널의 영상 목록 조회 훅 (API 라우트 사용)
 */
export function useChannelVideos(maxResults: number = 10) {
  return useQuery<YouTubeVideo[]>({
    queryKey: ["youtube", "channel", "videos", maxResults],
    queryFn: async () => {
      const response = await fetch(
        `/api/youtube/videos?maxResults=${maxResults}`
      );
      if (!response.ok) {
        throw new Error("유튜브 영상 목록을 가져오는데 실패했습니다.");
      }
      const data = await response.json();
      return data.videos;
    },
    staleTime: 1000 * 60 * 5, // 5분간 캐시 유지
  });
}

/**
 * 특정 영상 조회 훅
 */
export function useYouTubeVideo(videoId: string | null) {
  return useQuery<YouTubeVideo | null>({
    queryKey: ["youtube", "video", videoId],
    queryFn: () => (videoId ? getVideoById(videoId) : null),
    enabled: !!videoId,
    staleTime: 1000 * 60 * 5, // 5분간 캐시 유지
  });
}
