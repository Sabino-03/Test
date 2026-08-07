import { Component, input, InputSignal, output, OutputEmitterRef, signal, WritableSignal } from "@angular/core";

@Component({
    selector: 'app-filter',
    template:
    `
    <div class="relative flex flex-col items-center justify-center h-fit w-fit" >
        <button
                class="m-1 p-1 durations-300 transition-transform ease-out hover:cursor-pointer hover:scale-125"
                (click)="onClickShowFilters()" >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32" height="32" viewBox="0 0 24 24" fill="none"
                [attr.stroke]="strokeColor()" [attr.stroke-width]="strokeWidth()" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-list-filter-icon lucide-list-filter">
                    <path d="M2 5h20"/><path d="M6 12h12"/><path d="M9 19h6"/>
            </svg>
        </button>

        @if(clicked()) {
            <div class="absolute top-full mt-1 z-50 flex flex-col gap-3" >
                @for(choice of choices(); track $index) {
                    <button (click)="onClickSaveChoice(choice)" >
                        <label 
                                class="m-1 p-1 items-center justify-center
                                       bg-[#FFFFFF] hover:bg-[#1A2332] rounded-md
                                       text-md font-stretch-50% text-[#1A2332] hover:text-[#FFFFFF]
                                       hover:cursor-pointer"
                                id="choice_{{$index}}" > {{ choice }} </label>
                    </button>
                }
                @empty {
                    <label> NESSUNA SCELTA (SELEZIONABILE) . </label>
                }
            </div>
        }
    </div>
    `,
    styles: []
})

export class FilterComponent {

    public choices : InputSignal<string[]> = input<string[]>([]);
    protected clicked : WritableSignal<boolean> = signal<boolean>(false);
    protected strokeColor : WritableSignal<"#1A2332"> = signal<"#1A2332">("#1A2332");
    protected strokeWidth : WritableSignal<"1" | "3"> = signal<"1" | "3">("1");
    protected choice : OutputEmitterRef<string> = output<string>();

    protected onClickShowFilters() : void {
        this.clicked.update((clicked) => !clicked); //SI VERIFICA: AVVENUTA click

        this.clicked()
        ? this.strokeWidth.set("3")
        : this.strokeWidth.set("1")
    }

    protected onClickSaveChoice(choice : string) : void {
        this.choice.emit(choice);

        this.onClickShowFilters();
    }

}
