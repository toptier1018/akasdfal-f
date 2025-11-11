/**
 * 유튜브 영상 목록 API 라우트
 * 서버 사이드에서 유튜브 API를 호출하여 클라이언트에 안전하게 제공
 */

import { NextResponse } from "next/server";
import { getChannelVideos } from "@/services/youtube.service";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const maxResults = Number.parseInt(
      searchParams.get("maxResults") || "10",
      10
    );

    const videos = await getChannelVideos(maxResults);

    return NextResponse.json({ videos });
  } catch (error) {
    console.error("유튜브 영상 목록 API 오류:", error);
    return NextResponse.json(
      { error: "유튜브 영상 목록을 가져오는 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
