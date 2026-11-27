/** Runs a sticky (`y`) regular expression exactly at `position` */
export function execSticky(
	pattern: RegExp,
	text: string,
	position: number,
): null | RegExpExecArray {
	pattern.lastIndex = position;
	return pattern.exec(text);
}
