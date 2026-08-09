import { Component, output, OutputEmitterRef, signal, WritableSignal } from "@angular/core";

@Component({
    selector: 'app-search',
    template:
    `
    <div class="flex flex-row items-center h-fit w-fit" >
        <button
                class="m-1 p-1 durations-300 transition-transform ease-out hover:cursor-pointer hover:scale-125"
                (click)="onClick()" >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32" height="32" viewBox="0 0 24 24" fill="none"
                [attr.stroke]="strokeColor()" [attr.stroke-width]="strokeWidth()" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-search-icon lucide-search">
                    <path d="m21 21-4.34-4.34"/>
                    <circle cx="11" cy="11" r="8"/>
            </svg>
        </button>
    </div>
    `,
    styles: []
})

export class SearchComponent {

    protected strokeColor : WritableSignal<"#1A2332"> = signal<"#1A2332">("#1A2332");
    protected strokeWidth : WritableSignal<"2"> = signal<"2">("2");
    public clicked : OutputEmitterRef<void> = output<void>();

    protected onClick() : void {
        this.clicked.emit(); //SI VERIFICA: AVVENUTA click
    }

}
