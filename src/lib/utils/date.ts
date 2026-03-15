const dateFormatter = new Intl.DateTimeFormat('ko-KR', {
	month: 'short',
	day: 'numeric',
	weekday: 'short'
});

const relativeFormatter = new Intl.RelativeTimeFormat('ko-KR', { numeric: 'auto' });

const toDateOnly = (value: string) => new Date(`${value}T00:00:00`);

export const formatDateLabel = (value: string) => dateFormatter.format(toDateOnly(value));

export const formatDateRange = (startDate: string, endDate: string) =>
	`${formatDateLabel(startDate)} - ${formatDateLabel(endDate)}`;

export const getDurationDays = (startDate: string, endDate: string) => {
	const start = toDateOnly(startDate);
	const end = toDateOnly(endDate);
	const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));

	return Math.max(diff + 1, 1);
};

export const getTripTimingLabel = (startDate: string, endDate: string) => {
	const today = toDateOnly(new Date().toISOString().slice(0, 10));
	const start = toDateOnly(startDate);
	const end = toDateOnly(endDate);

	if (today >= start && today <= end) {
		return '현재 진행 중';
	}

	if (today < start) {
		const diff = Math.round((start.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
		return `${relativeFormatter.format(diff, 'day')} 출발`;
	}

	return '지난 여행';
};

export const getInputDateOffset = (daysFromNow: number) => {
	const date = new Date();
	date.setDate(date.getDate() + daysFromNow);
	return date.toISOString().slice(0, 10);
};
