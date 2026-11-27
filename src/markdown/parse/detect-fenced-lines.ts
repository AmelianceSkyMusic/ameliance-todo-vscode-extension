const FENCE_OPEN = /^[ \t]*(`{3,}|~{3,})/;
const FENCE_CLOSE = /^[ \t]*(`{3,}|~{3,})[ \t]*$/;

type OpenFence = {
	character: string;
	length: number;
};

/** Marks every line that belongs to a fenced code block, delimiters included */
export function detectFencedLines(lines: string[]): boolean[] {
	let openFence: null | OpenFence = null;

	return lines.map((line) => {
		if (openFence === null) {
			const opening = FENCE_OPEN.exec(line)?.[1];
			if (opening) {
				openFence = { character: opening.charAt(0), length: opening.length };
				return true;
			}
			return false;
		}

		const closing = FENCE_CLOSE.exec(line)?.[1];
		if (
			closing &&
			closing.charAt(0) === openFence.character &&
			closing.length >= openFence.length
		) {
			openFence = null;
		}
		return true;
	});
}
