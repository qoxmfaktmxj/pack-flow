import type { TemplateDefinition, TripTemplateKey } from '$lib/types';

export const STYLE_TAG_SUGGESTIONS = [
	'해변 휴식',
	'도시 산책',
	'출장 모드',
	'겨울 체류',
	'가벼운 주말'
];

export const CATEGORY_SUGGESTIONS = [
	'의류',
	'세면',
	'전자기기',
	'서류',
	'건강',
	'잡화',
	'해변',
	'업무',
	'방한'
];

export const TEMPLATE_DEFINITIONS: TemplateDefinition[] = [
	{
		key: 'beach',
		label: '해변 템플릿',
		description: '볕이 좋은 바닷가 일정에 필요한 가벼운 짐 구성이에요.',
		styleTag: '해변 휴식',
		items: [
			{ name: '수영복', category: '해변', quantity: 1, essential: true, packed: false, memo: '젖은 옷 보관 파우치와 함께' },
			{ name: '비치 타월', category: '해변', quantity: 1, essential: true, packed: false, memo: '' },
			{ name: '선크림', category: '건강', quantity: 1, essential: true, packed: false, memo: 'SPF 50+' },
			{ name: '샌들', category: '의류', quantity: 1, essential: false, packed: false, memo: '' },
			{ name: '선글라스', category: '잡화', quantity: 1, essential: false, packed: false, memo: '' },
			{ name: '얇은 셔츠', category: '의류', quantity: 2, essential: true, packed: false, memo: '통풍 좋은 소재' }
		]
	},
	{
		key: 'business',
		label: '출장 템플릿',
		description: '미팅과 이동이 많은 일정에 맞춘 깔끔한 체크리스트예요.',
		styleTag: '출장 모드',
		items: [
			{ name: '노트북', category: '전자기기', quantity: 1, essential: true, packed: false, memo: '' },
			{ name: '노트북 충전기', category: '전자기기', quantity: 1, essential: true, packed: false, memo: '' },
			{ name: '셔츠', category: '의류', quantity: 3, essential: true, packed: false, memo: '구김 적은 소재' },
			{ name: '재킷', category: '의류', quantity: 1, essential: true, packed: false, memo: '' },
			{ name: '명함', category: '업무', quantity: 1, essential: false, packed: false, memo: '필요 시만' },
			{ name: '회의 자료', category: '서류', quantity: 1, essential: true, packed: false, memo: '발표 파일 백업 포함' }
		]
	},
	{
		key: 'winter',
		label: '겨울 템플릿',
		description: '한파나 눈 예보가 있는 일정에 맞춘 보온 중심 구성입니다.',
		styleTag: '겨울 체류',
		items: [
			{ name: '롱패딩', category: '방한', quantity: 1, essential: true, packed: false, memo: '' },
			{ name: '히트텍', category: '의류', quantity: 2, essential: true, packed: false, memo: '' },
			{ name: '장갑', category: '방한', quantity: 1, essential: true, packed: false, memo: '' },
			{ name: '목도리', category: '방한', quantity: 1, essential: false, packed: false, memo: '' },
			{ name: '핸드크림', category: '세면', quantity: 1, essential: false, packed: false, memo: '건조 대비' },
			{ name: '두꺼운 양말', category: '의류', quantity: 3, essential: true, packed: false, memo: '' }
		]
	}
];

export const TEMPLATE_MAP: Record<TripTemplateKey, TemplateDefinition> = {
	beach: TEMPLATE_DEFINITIONS[0],
	business: TEMPLATE_DEFINITIONS[1],
	winter: TEMPLATE_DEFINITIONS[2]
};
