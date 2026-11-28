export type SectionId = "stories" | "photos";

export function sectionOf(pathname: string): SectionId {
	return pathname.startsWith("/photos") ? "photos" : "stories";
}
