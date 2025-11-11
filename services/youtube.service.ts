/**
 * 유튜브 API 서비스
 * 채널의 영상 목록을 가져오는 로직
 */

import { YouTubeVideo, YouTubeApiResponse } from "@/types/youtube";

const YOUTUBE_API_KEY = process.env.YOUTUBE_API_KEY;
const YOUTUBE_CHANNEL_ID =
  process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID || "UCFGfXpMHWN4Nltr4wK0a4qA";

const YOUTUBE_API_BASE_URL = "https://www.googleapis.com/youtube/v3";

/**
 * 채널의 최신 영상 목록 가져오기
 * @param maxResults 최대 결과 수 (기본값: 10)
 * @returns 유튜브 영상 목록
 */
export async function getChannelVideos(
  maxResults: number = 10
): Promise<YouTubeVideo[]> {
  if (!YOUTUBE_API_KEY) {
    console.error("YOUTUBE_API_KEY가 설정되지 않았습니다.");
    return [];
  }

  if (!YOUTUBE_CHANNEL_ID) {
    console.error("YOUTUBE_CHANNEL_ID가 설정되지 않았습니다.");
    return [];
  }

  try {
    const response = await fetch(
      `${YOUTUBE_API_BASE_URL}/search?` +
        `part=snippet&` +
        `channelId=${YOUTUBE_CHANNEL_ID}&` +
        `type=video&` +
        `order=date&` +
        `maxResults=${maxResults}&` +
        `key=${YOUTUBE_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`유튜브 API 오류: ${response.status}`);
    }

    const data: {
      items: Array<{
        id: { videoId: string };
        snippet: {
          title: string;
          description: string;
          thumbnails: {
            default: { url: string };
            medium: { url: string };
            high: { url: string };
          };
          publishedAt: string;
          channelId: string;
          channelTitle: string;
        };
      }>;
      nextPageToken?: string;
      pageInfo: {
        totalResults: number;
        resultsPerPage: number;
      };
    } = await response.json();

    const videos: YouTubeVideo[] = data.items.map((item) => ({
      id: item.id.videoId,
      videoId: item.id.videoId,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: {
        default: item.snippet.thumbnails.default.url,
        medium: item.snippet.thumbnails.medium.url,
        high: item.snippet.thumbnails.high.url,
      },
      publishedAt: item.snippet.publishedAt,
      channelId: item.snippet.channelId,
      channelTitle: item.snippet.channelTitle,
    }));

    return videos;
  } catch (error) {
    console.error("유튜브 영상 목록 가져오기 실패:", error);
    return [];
  }
}

/**
 * 특정 영상 ID로 영상 정보 가져오기
 * @param videoId 유튜브 영상 ID
 * @returns 유튜브 영상 정보
 */
export async function getVideoById(
  videoId: string
): Promise<YouTubeVideo | null> {
  if (!YOUTUBE_API_KEY) {
    console.error("YOUTUBE_API_KEY가 설정되지 않았습니다.");
    return null;
  }

  try {
    const response = await fetch(
      `${YOUTUBE_API_BASE_URL}/videos?` +
        `part=snippet&` +
        `id=${videoId}&` +
        `key=${YOUTUBE_API_KEY}`
    );

    if (!response.ok) {
      throw new Error(`유튜브 API 오류: ${response.status}`);
    }

    const data: {
      items: Array<{
        id: string;
        snippet: {
          title: string;
          description: string;
          thumbnails: {
            default: { url: string };
            medium: { url: string };
            high: { url: string };
          };
          publishedAt: string;
          channelId: string;
          channelTitle: string;
        };
      }>;
    } = await response.json();

    if (data.items.length === 0) {
      return null;
    }

    const item = data.items[0];
    return {
      id: item.id,
      videoId: item.id,
      title: item.snippet.title,
      description: item.snippet.description,
      thumbnail: {
        default: item.snippet.thumbnails.default.url,
        medium: item.snippet.thumbnails.medium.url,
        high: item.snippet.thumbnails.high.url,
      },
      publishedAt: item.snippet.publishedAt,
      channelId: item.snippet.channelId,
      channelTitle: item.snippet.channelTitle,
    };
  } catch (error) {
    console.error("유튜브 영상 정보 가져오기 실패:", error);
    return null;
  }
}
