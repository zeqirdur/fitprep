// Formatting helpers (Swiss German conventions).

/** 2400 -> "2'400" */
export function formatNumber(n: number): string {
	return Math.round(n)
		.toString()
		.replace(/\B(?=(\d{3})+(?!\d))/g, "'");
}

export function formatKcal(n: number): string {
	return `${formatNumber(n)} kcal`;
}

/** Ingredient amount: 0.5 -> "½", 1.5 -> "1,5" */
export function formatAmount(amount: number | null, unit: string): string {
	if (amount === null) return unit;
	const value = amount === 0.5 ? '½' : amount.toString().replace('.', ',');
	return unit ? `${value} ${unit}` : value;
}
