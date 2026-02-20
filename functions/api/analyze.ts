interface Env {
  GEMINI_API_KEY: string;
}

interface RequestBody {
  image: string; // Base64 Data URL
  height: string;
  weight: string;
}

import { GoogleGenerativeAI } from '@google/generative-ai';

export const onRequestPost: PagesFunction<Env> = async (context) => {
  try {
    const { request, env } = context;
    const body: RequestBody = await request.json();
    const { image, height, weight } = body;

    if (!image || !height || !weight) {
      return new Response(JSON.stringify({ error: 'Missing required fields' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    if (!env.GEMINI_API_KEY) {
      return new Response(JSON.stringify({ error: 'Server configuration error: Missing API Key' }), {
        status: 500,
        headers: { 'Content-Type': 'application/json' },
      });
    }

    // Initialize Gemini API
    const genAI = new GoogleGenerativeAI(env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // Prepare image for Gemini (remove data:image/png;base64, prefix)
    const base64Image = image.split(',')[1];
    
    // Determine mime type from data URL
    const mimeType = image.substring(image.indexOf(':') + 1, image.indexOf(';'));

    const imagePart = {
      inlineData: {
        data: base64Image,
        mimeType: mimeType,
      },
    };

    const prompt = `
      당신은 전문적인 퍼스널 스타일리스트입니다.
      사용자의 신체 정보는 키 ${height}cm, 몸무게 ${weight}kg입니다.
      첨부된 사진을 바탕으로 다음 항목을 포함하여 상세하고 친절한 스타일링 보고서를 한국어로 작성해 주세요.
      Markdown 형식으로 출력해 주세요.

      1. **체형 및 특징 분석**: 사용자의 체형 특징을 긍정적인 어조로 분석합니다.
      2. **추천 스타일링**:
         - **상의**: 추천하는 디자인, 핏, 소재.
         - **하의**: 추천하는 디자인, 기장, 핏.
         - **전체적인 룩**: 비즈니스 캐주얼, 데이트 룩 등 상황별 추천.
      3. **색상 추천 (퍼스널 컬러 추정)**: 피부톤에 어울리는 색상과 피해야 할 색상.
      4. **피해야 할 스타일**: 체형의 단점을 부각시킬 수 있는 스타일.
      5. **팁**: 액세서리나 헤어스타일 등 추가 조언.
      
      보고서는 사용자가 읽기 쉽도록 명확하고 구체적으로 작성해 주세요.
    `;

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text();

    return new Response(JSON.stringify({ report: text }), {
      headers: { 'Content-Type': 'application/json' },
    });

  } catch (error: any) {
    console.error('Error processing request:', error);
    return new Response(JSON.stringify({ error: error.message || 'Internal Server Error' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
