const WORD_CHARACTER = /[\p{L}\p{N}_]/u;

export function isWordCharacter(character: string | undefined): boolean {
	return character !== undefined && WORD_CHARACTER.test(character);
}
