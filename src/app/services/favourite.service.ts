import { Injectable, signal, WritableSignal } from "@angular/core";

@Injectable({providedIn: 'root'})
export class FavouriteService {

    private favouriteCounter : WritableSignal<number> = signal<number>(0);
    private favouriteList : WritableSignal<number[]> = signal<number[]>([]);

    constructor() {
        this.favouriteCounter.set(Number(localStorage.getItem(`Number Of Favourites`)));

        for(let i=1; i<=this.favouriteCounter(); i++) {
            this.favouriteList.update((favouriteList : number[]) => [...favouriteList, Number(localStorage.getItem(`Favourite Character Id ${i}`))]);
        }
    }

    public getFavouriteCounter() : number { return this.favouriteCounter(); }

    public setFavouriteCharacter(characterId : number) : void {
        this.favouriteCounter.update((favouriteCounter : number) => ++favouriteCounter);
        localStorage.setItem(`Number Of Favourites`, `${this.favouriteCounter()}`);

        this.favouriteList.update((favouriteList : number[]) => [...favouriteList, characterId]);
        localStorage.setItem(`Favourite Character Id ${this.favouriteCounter()}`, `${characterId}`);
    }

}
