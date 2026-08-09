import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { map, Observable, switchMap, toArray } from "rxjs";
import { Character, CharacterResults } from "../models/character";
import { PageService } from "./page.service";

@Injectable({providedIn: 'root'})
export class ListService {

    private readonly http = inject(HttpClient);
    private readonly pageService = inject(PageService);
    private readonly api : string = `https://rickandmortyapi.com/api/character`;

    constructor() { this.pageService.addPage(); }

    private getCharacterInfoList(page : number) : Observable<CharacterResults[]> {
        return this.http.get<Character>(`${this.api}?page=${page}`)
        .pipe(
            map((character : Character) => character.results),
            switchMap((results : CharacterResults[]) => results),
            map((results : CharacterResults) => {
                return {
                    id: results.id,
                    name: results.name,
                    status: results.status,
                    species: results.species,
                    type: results.type,
                    gender: results.gender,
                    origin: { name: results.origin.name, url: results.origin.url },
                    location: { name: results.location.name, url: results.location.url },
                    image: results.image,
                    episode: results.episode,
                    url: results.url,
                    created: results.created
                }
            }),
            toArray()
        )
    }

    public getInitialList() : Observable<CharacterResults[]> {
        let page : number = this.pageService.getPage();
        return this.getCharacterInfoList(page);
    }

    public getNextList() : Observable<CharacterResults[]> {
        let page : number = this.pageService.addPage();
        return this.getCharacterInfoList(page);
    }

    public getPrevList() : Observable<CharacterResults[]> {
        let page : number = this.pageService.subtractPage();
        return this.getCharacterInfoList(page);
    }

}
