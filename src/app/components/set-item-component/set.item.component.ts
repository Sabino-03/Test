import { Component, input, InputSignal, output, OutputEmitterRef, signal, WritableSignal } from "@angular/core";

@Component({
    selector: 'app-set-item',
    template:
    `
    <div class="flex flex-row items-center h-fit w-fit" >
        <button
                class="m-1 p-1 durations-300 transition-transform ease-out hover:cursor-pointer hover:scale-125"
                (click)="onClick()" >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24" height="24" viewBox="0 0 24 24" fill="none"
                [attr.stroke]="strokeColor()" [attr.stroke-width]="strokeWidth()" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-star-plus-icon lucide-star-plus">
                    <path d="M11.013 18.582 6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16l2.309-4.679a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904L20 11.5"/>
                    <path d="M15 18h6"/>
                    <path d="M18 15v6"/>
            </svg>
        </button>
    </div>
    `,
    styles: []
})

export class SetItemComponent {

    public favCharId : InputSignal<number> = input<number>(0);
    protected strokeColor : WritableSignal<"#FFC638"> = signal<"#FFC638">("#FFC638");
    protected strokeWidth : WritableSignal<"2"> = signal<"2">("2");
    public clicked : OutputEmitterRef<void> = output<void>();

    protected onClick() : void {
        this.clicked.emit(); //SI VERIFICA: AVVENUTA click
    }

}
