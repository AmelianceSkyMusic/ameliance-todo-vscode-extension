export type PersistedUiState = {
	/** Column titles, so collapsed columns survive a reload of the file */
	collapsed: string[];
	query: string;
	tags: string[];
};
