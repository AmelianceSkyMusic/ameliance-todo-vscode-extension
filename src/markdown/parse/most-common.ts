/** The most frequent value (the first one wins a tie), or `fallback` for an empty list */
export function mostCommon<Value>(values: Value[], fallback: Value): Value {
	const counts = new Map<Value, number>();
	let winner = fallback;
	let winnerCount = 0;

	for (const value of values) {
		const count = (counts.get(value) ?? 0) + 1;
		counts.set(value, count);
		if (count > winnerCount) {
			winner = value;
			winnerCount = count;
		}
	}

	return winner;
}
