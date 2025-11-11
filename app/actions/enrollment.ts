"use server";

/**
 * Notion 데이터베이스에 강의 신청 정보를 저장하는 서버 액션
 *
 * 참고: Notion 데이터베이스의 속성 이름이 "이름", "이메일"이 아닌 경우,
 * 아래 properties 객체의 키 값을 실제 데이터베이스 속성 이름으로 변경해야 합니다.
 */
export async function submitEnrollment(data: { name: string; email: string }) {
  try {
    const notionApiKey = process.env.NOTION_API_KEY;
    const notionDatabaseId = process.env.NOTION_DATABASE_ID;

    // 환경 변수 확인
    if (!notionApiKey || !notionDatabaseId) {
      console.error("환경 변수 누락:", {
        hasApiKey: !!notionApiKey,
        hasDatabaseId: !!notionDatabaseId,
      });
      return {
        success: false,
        error: "Notion API 설정이 올바르지 않습니다. 환경 변수를 확인해주세요.",
      };
    }

    // Notion API에 페이지 생성 요청
    const response = await fetch("https://api.notion.com/v1/pages", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${notionApiKey}`,
        "Content-Type": "application/json",
        "Notion-Version": "2022-06-28",
      },
      body: JSON.stringify({
        parent: {
          database_id: notionDatabaseId,
        },
        properties: {
          // 속성 이름은 Notion 데이터베이스의 실제 속성 이름과 정확히 일치해야 합니다.
          // 데이터베이스에서 속성 이름을 확인한 후 여기에 입력하세요.
          // 예: "이름", "Name", "name", "성함" 등
          이름: {
            title: [
              {
                text: {
                  content: data.name,
                },
              },
            ],
          },
          // 이메일 속성도 데이터베이스에서 확인한 이름으로 변경하세요.
          // 예: "이메일", "Email", "email", "E-mail" 등
          이메일: {
            email: data.email,
          },
        },
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Notion API 에러:", {
        status: response.status,
        statusText: response.statusText,
        error: errorData,
      });

      // 에러 메시지 추출
      let errorMessage = "데이터 저장에 실패했습니다.";
      if (errorData.message) {
        errorMessage = errorData.message;
      } else if (errorData.code) {
        errorMessage = `오류 코드: ${errorData.code}`;
      } else {
        errorMessage = response.statusText || "알 수 없는 오류가 발생했습니다.";
      }

      return {
        success: false,
        error: errorMessage,
      };
    }

    const result = await response.json();

    return {
      success: true,
      data: result,
    };
  } catch (error) {
    console.error("강의 신청 처리 중 오류:", error);
    return {
      success: false,
      error:
        error instanceof Error
          ? `오류: ${error.message}`
          : "알 수 없는 오류가 발생했습니다.",
    };
  }
}
