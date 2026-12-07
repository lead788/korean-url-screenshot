export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: "application/pdf"; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface CaptureUrlScreenshotInput {
	/** 캡처할 페이지의 전체 주소입니다. `https://`까지 포함해서 보냅니다. 예: `https://www.naver.com/`, `https://example.com/event` */
	url: string;
}
/** URL 화면캡처 */
export function captureUrlScreenshot(input: CaptureUrlScreenshotInput, options?: ApickOptions): Promise<ApickResponse>;

export interface GetUrlHtmlInput {
	/** HTML을 가져올 페이지의 전체 주소입니다. `https://`까지 포함해서 보냅니다. 예: `https://apick.app`, `https://example.com/news/1001` */
	url: string;
}
/** URL HTML 추출 */
export function getUrlHtml(input: GetUrlHtmlInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	captureUrlScreenshot(input: CaptureUrlScreenshotInput, options?: ApickOptions): Promise<ApickResponse>;
	getUrlHtml(input: GetUrlHtmlInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof captureUrlScreenshot;
export default main;
