/** 자격증 — 항목을 추가·수정하세요 */
export type CertificationItem = {
	name: string;
	date?: string;
	grade?: string;
};

export const certifications: CertificationItem[] = [
	{
		name: '정보처리기사',
		date: '2026.12.18',
	},
	{
		name: 'OPIc',
		grade: 'IM3',
	},
];

/** 준비 중인 자격증 */
export const certificationsPrep: CertificationItem[] = [
	{
		name: 'SQLD',
	},
	{
		name: '한국사능력검정시험 1급',
	},
	{
		name: 'TOEIC',
		// date: '800⬆️',
	},
	{
		name: '빅데이터분석기사 실기',
	},
];
