export type PhotoImage = {
	url: string;
	width: number;
	height: number;
};

export type PhotoCollectionSummary = {
	id: string;
	name: string;
	slug: string;
	captured: string | null;
	uploaded: string;
	count: number;
	cover: PhotoImage | null;
};

export type Photo = {
	id: string;
	name: string;
	captured: string | null;
	uploaded: string;
	tags: string[];
	width: number;
	height: number;
	thumb: PhotoImage;
	web: PhotoImage;
};

export type PhotoCollection = {
	id: string;
	name: string;
	slug: string;
	captured: string | null;
	uploaded: string;
	photos: Photo[];
};
