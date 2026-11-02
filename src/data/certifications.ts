/** 자격증 — 항목을 추가·수정하세요 */
export type CertificationItem = {
	name: string;
	date: string;
};

export const certifications: CertificationItem[] = [
	{
		name: '정보처리기사',
		date: '2026.12.18',
	},
];

/** 준비 중인 자격증 */
export const certificationsPrep: CertificationItem[] = [
	{
		name: 'SQLD',
		date: '2026.11.14',
	},
	{
		name: '한국사능력검정시험 1급',
		date: '내년 초 응시 예정',
	},
	{
		name: 'TOEIC',
		date: '800⬆️',
	},
	{
		name: '빅데이터분석기사 실기',
		date: '2026.11.28',
	},
];
