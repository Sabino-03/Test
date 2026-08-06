import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { concatMap, filter, first, interval, map, Observable, switchMap, tap } from "rxjs";
import { Character, CharacterResults } from "../models/character";

@Injectable({providedIn: 'root'})
export class SearchService {

    private readonly http = inject(HttpClient);
    private readonly api : string = `https://rickandmortyapi.com/api/character`;
    private characterId : WritableSignal<number> = signal<number>(0);
    private characterSearched : WritableSignal<CharacterResults> = signal<CharacterResults>({
        id: 0, name: "", status: "", species: "", type: "", gender: "", origin: {name: "", url: ""}, location: {name: "", url: ""}, image: "", episode: [""], url: "", created: ""
    });

    public getCharacterId() : number { return this.characterId(); }

    public getCharacterSearched() : CharacterResults { return this.characterSearched(); }

    public setCharacterId(characterId : number) : void { this.characterId.set(characterId); }

    public setCharacterSearched(characterResults : CharacterResults) : void { this.characterSearched.set(characterResults); }

    public searchCharacterById(characterId : number) : Observable<CharacterResults> {
        return interval(50)
        .pipe(
            tap((page : number) => page),
            concatMap((page : number) => {
                return this.http.get<Character>(`${this.api}?page=${page}`)
                .pipe(
                    map((character : Character) => character.results),
                    switchMap((results : CharacterResults[]) => results)
                )
            }),
            filter((results : CharacterResults) => results.id===characterId),
            first()
        )
    }

    public searchCharacterByNameStatus(characterName : string, characterStatus : string) : Observable<CharacterResults> {
        return interval(50)
        .pipe(
            tap((page : number) => page),
            concatMap((page : number) => {
                return this.http.get<Character>(`${this.api}?page=${page}`)
                .pipe(
                    map((character : Character) => character.results),
                    switchMap((results : CharacterResults[]) => results)
                )
            }),
            filter((results : CharacterResults) => results.name===characterName && results.status===characterStatus),
            first()
        )
    }

}
