export interface Location {
    info: {
        count: number,
        pages: number,
        next: string,
        prev: string
    },
    results: LocationResults[]
}



export interface LocationResults {
    id: number | null,
    name: string | null,
    type: string | null,
    dimension: string | null,
    residents: (string | null)[],
    url: string | null,
    created: string | null
}
