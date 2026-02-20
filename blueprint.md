# Personal Stylist Service Blueprint

## Overview
사용자가 자신의 사진을 업로드하고 신체 정보(키, 몸무게)를 입력하여 퍼스널 스타일링 제안을 받을 수 있는 서비스입니다.

## Current Plan
1. **UI 구현** (완료): 깔끔하고 현대적인 디자인의 입력 폼 제작.
2. **기능 구현** (완료):
    - 이미지 업로드 및 미리보기.
    - 키/몸무게 입력 필드 (숫자 전용).
    - **API 연동**: Cloudflare Pages Functions와 Gemini API를 사용하여 스타일 분석 보고서 생성.
3. **디자인 요소** (완료):
    - 부드러운 그림자와 둥근 모서리를 사용한 카드 레이아웃.
    - 직관적인 아이콘 활용 (lucide-react).
    - 반응형 웹 디자인.
    - Markdown 렌더링 지원.

## Technical Stack
- **Frontend**: React (TypeScript), Vite
- **Icons**: Lucide React
- **Styling**: CSS Modules (or standard CSS with modern features)
- **Backend (Edge)**: Cloudflare Pages Functions
- **AI**: Google Gemini API (`gemini-1.5-flash`)

## API Endpoints
- `POST /api/analyze`: 
    - Input: `{ image: string (base64), height: string, weight: string }`
    - Output: `{ report: string (markdown) }`