import { Component, inject, OnInit, signal, WritableSignal } from "@angular/core";
import { ArrowNextComponent } from "../arrow-next-component/arrow.next.component";
import { CardComponent } from "../card-component/card.component";
import { CharacterResults } from "../../models/character";
import { FavouriteService } from "../../services/favourite.service";
import { ListService } from "../../services/list.service";
import { PageService } from "../../services/page.service";

@Component({
    selector: 'app-list-characters',
    templateUrl: './list.html',
    styles: [],
    imports: [
        ArrowNextComponent,
        CardComponent
    ]
})

export class ListComponent implements OnInit {

    private readonly favouriteService = inject(FavouriteService);
    private readonly listService = inject(ListService);
    private readonly pageService = inject(PageService);
    protected charactersList : WritableSignal<CharacterResults[]> = signal<CharacterResults[]>([]);
    protected page : WritableSignal<number> = signal<number>(0);

    ngOnInit() : void {
        this.listService.getInitialList()
        .subscribe({
            next: (results : CharacterResults[]) => { this.charactersList.set(results); },
            error: (err) => {},
            complete: () => {}
        })

        this.page.set(Number(localStorage.getItem(`Page Number : `)));
        for(let i=1; i<this.page(); i++) {
            this.listService.getNextList()
            .subscribe({
                next: (results : CharacterResults[]) => { this.charactersList.update((charactersList : CharacterResults[]) => charactersList.concat(results)); },
                error: (err) => {},
                complete: () => {}
            })
        }
    }

    onClickNextPage() : void {
        this.listService.getNextList()
        .subscribe({
            next: (results : CharacterResults[]) => { this.charactersList.update((charactersList : CharacterResults[]) => charactersList.concat(results)); },
            error: (err) => {},
            complete: () => {}
        })

        this.page.set(this.pageService.getPage());
        localStorage.setItem(`Page Number : `, `${this.page()}`);
    }

    onClickSetItem(character : CharacterResults) : void { this.favouriteService.setFavouriteCharacter(character.id!); }

    onClickRemoveItem(character : CharacterResults) : void {}

}
