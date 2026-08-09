import { Component, computed, input, InputSignal, OnInit, output, OutputEmitterRef, signal, WritableSignal } from "@angular/core";
import { SetItemComponent } from "../set-item-component/set.item.component";
import { RemoveItemComponent } from "../remove-item-component/remove.item.component";
import { CharacterResults } from "../../models/character";

@Component({
    selector: 'app-card',
    template:
    `
    <div class="flex flex-col m-5 p-5 h-fit w-fit
                border-solid border-[#97CE4C] border-4 rounded-3xl
                bg-linear-to-t from-[#1A2332] to-[#F2F2F2]
                duration-300 transition-transform ease-out hover:scale-105 hover:shadow-[0_5px_10px_rgba(0,0,0,0.7)]" >
        <div class="flex items-center justify-center" id="image" >
            <img class="h-55 w-55 rounded-2xl"
                 [src]="image()"
                 [alt]="image()" >
        </div>

        <div class="flex flex-col items-center justify-center" id="info" >
            <label class="my-3 p-1 text-lg font-bold text-[#1A2332]
                          border-solid border-gray-100 border-2 rounded-2xl
                          bg-gray-50"
                   id="Nome" > {{ name() }} </label>

            <div class="flex flex-row items-center justify-center my-1 p-1 gap-3
                        border-solid border-gray-100 border-y" >
                <div [class]="'h-3 w-3 rounded-full ' + characterStatus()"
                     id="Stato" ></div>

                <label class="text-sm font-bold text-[#F2F2F2]"
                       id="Specie" > {{ species() }} </label>
            </div>

            <label class="my-0.5 text-sm font-bold text-[#F2F2F2]"
                   id="Location" > {{ location().name }} </label>

            <label class="my-0.5 text-sm font-bold text-[#F2F2F2]"
                   id="Origin" > {{ origin().name }} </label>
        </div>

        @if(!handleFavouriteItem()) {
            <app-set-item class="flex items-center justify-end" (clicked)="clickFromSetItem()" ></app-set-item>
        }
        @else {
            <app-remove-item class="flex items-center justify-end" (clicked)="clickFromRemoveItem()" ></app-remove-item>
        }
    </div>
    `,
    styleUrls: [],
    imports: [
        SetItemComponent,
        RemoveItemComponent
    ]
})

export class CardComponent implements OnInit {

    public characterCard : InputSignal<CharacterResults> = input<CharacterResults>({
        id: 0, name: "", status: "", species: "", type: "", gender: "", origin: {name: "", url: ""}, location: {name: "", url: ""}, image: "", episode: [""], url: "", created: ""
    });
    protected name : WritableSignal<string> = signal<string>("Not Found");
    protected status : WritableSignal<string> = signal<string>("unknown");
    protected species : WritableSignal<string> = signal<string>("unknown");
    protected type : WritableSignal<string> = signal<string>("unknown");
    protected origin : WritableSignal<{name: string, url: string}> = signal<{name: string, url: string}>({name: "", url: ""});
    protected location : WritableSignal<{name: string, url: string}> = signal<{name: string, url: string}>({name: "", url: ""});
    protected image : WritableSignal<string> = signal<string>("unknown");
    protected episode : WritableSignal<(string | null)[]> = signal<(string | null)[]>([""]);
    protected handleFavouriteItem : WritableSignal<boolean> = signal<boolean>(false);
    public setItem : OutputEmitterRef<void> = output<void>();
    public removeItem : OutputEmitterRef<void> = output<void>();

    protected characterStatus = computed(() => {
        return this.status() === "Alive" ? 'bg-[#97CE4C]' : this.status() === "Dead" ? 'bg-[#EF4444]' : 'bg-[#9CA3AF]'
    });

    public ngOnInit() : void {
        this.name.set(this.characterCard().name!);
        this.status.set(this.characterCard().status!);
        this.species.set(this.characterCard().species!);
        this.type.set(this.characterCard().type!);
        this.origin.set({name: this.characterCard().origin.name!, url: this.characterCard().origin.url!});
        this.location.set({name: this.characterCard().location.name!, url: this.characterCard().location.url!});
        this.image.set(this.characterCard().image!);
        this.episode.set(this.characterCard().episode);
    }

    clickFromSetItem() : void {
        this.handleFavouriteItem.update((handleFavouriteItem : boolean) => !handleFavouriteItem);
        this.setItem.emit();
    }

    clickFromRemoveItem() : void {
        this.handleFavouriteItem.update((handleFavouriteItem : boolean) => !handleFavouriteItem);
        this.removeItem.emit();
    }

}
