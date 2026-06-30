import Dexie, { type EntityTable } from 'dexie';

interface Manga {
	id: number;
	sourceid: string;
	title: string;
	cover: string;
	description: string;
	status: string;
	tags: string[];
	inlibrary: boolean;
	lastupdated: number;
}

interface Chapter {
	id: string;
	mangaid: number;
	sourceid: string;
	title: string;
	chapternumber: number;
	volumenumber?: number;
	uploaddate: number;
	read: boolean;
	lastpageread: number;
}

interface History {
	mangaid: number;
	sourceid: string;
	chapterid: string;
	lastread: number;
	page: number;
}

interface Source {
	id: string;
	name: string;
	version: string;
	repouri: string;
	enabled: boolean;
	settings: Record<string, unknown>;
}

interface Setting {
	key: string;
	value: string;
}

const db = new Dexie('komari') as Dexie & {
	manga: EntityTable<Manga, 'id'>;
	chapters: EntityTable<Chapter, 'id'>;
	history: EntityTable<History, 'mangaid'>;
	sources: EntityTable<Source, 'id'>;
	settings: EntityTable<Setting, 'key'>;
};

db.version(1).stores({
	manga: 'id, sourceid, inlibrary, lastupdated',
	chapters: 'id, mangaid, sourceid, chapternumber, read',
	history: 'mangaid, lastread',
	sources: 'id, enabled',
	settings: 'key'
});

export { db };
export type { Manga, Chapter, History, Source, Setting };
