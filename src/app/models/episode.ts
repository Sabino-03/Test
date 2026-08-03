export interface Episode {
    info: {
        count: number,
        pages: number,
        next: string,
        prev: string
    },
    results: EpisodeResults[]
}



export interface EpisodeResults {
    id: number | null,
    name: string | null,
    air_date: string | null,
    episode: string | null,
    characters: (string | null)[],
    url: string | null,
    created: string | null
}
