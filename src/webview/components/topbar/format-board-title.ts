const BOARD_SUFFIX = /(?:\.(?:todo|kanban))?\.md$/i;
const LEADING_DOTS = /^[._]+/;

/** `._TODO-example.md` → `TODO example`, `roadmap.kanban.md` → `roadmap` */
export function formatBoardTitle(fileName: string): string {
	return fileName
		.replace(BOARD_SUFFIX, '')
		.replace(LEADING_DOTS, '')
		.replace(/[-_]+/g, ' ')
		.trim();
}
