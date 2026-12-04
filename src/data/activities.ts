/** 활동(Activities) — 항목을 추가·수정하세요 */
export type RolePart = {
	text: string;
	/** text 앞에 붙일 작은 아이콘 경로 (public 기준) */
	icon?: string;
	/** 아이콘 높이 배율 (기본 1, 글자 크기 기준) */
	iconScale?: number;
};

export type ActivityItem = {
	company: string;
	role: string | RolePart[];
	period: string;
	note?: string;
	/** company에 걸 링크 */
	link?: string;
};

export const activities: ActivityItem[] = [
	{
		company: '글로벌하이텍전자',
		role: '국가근로장학',
		period: '2024.03 - 2024.08',
	},
	{
		company: '(주)코멘토 SW 직무부트캠프',
		role: '수료',
		period: '2024.07 - 2024.08',
		note: '기획부터 개발까지 파이썬 백엔드 개발 실무 체험',
	},
	{
		company: '경희대 해커톤 khuthon 2026',
		role: '우수상',
		period: '2026.05',
		note: 'Team name: Six Sense',
	},
	{
		company: 'Baekjoon Online Judge',
		role: [
			{ text: 'Gold 2', icon: '/images/icons/solvedac-gold2.svg', iconScale: 1 },
			{ text: 'Class 4', icon: '/images/icons/solvedac-class4.svg', iconScale: 1.2 },
		],
		link: 'https://solved.ac/profile/jiholee',
		period: '2024.02 - ing',
		note: '최장 스트릭 기록 800+',
	},
];
