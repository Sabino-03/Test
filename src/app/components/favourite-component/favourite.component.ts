import { Component, inject, signal, WritableSignal } from "@angular/core";
import { Router } from "@angular/router";

@Component({
    selector: 'app-favourite',
    template:
    `
    <button
            class="m-1 p-1 durations-300 transition-transform ease-out rounded-full hover:bg-gray-100 hover:cursor-pointer hover:scale-125"
            (click)="onClick()" >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32" height="32" viewBox="0 0 24 24" fill="none"
            [attr.stroke]="strokeColor()" [attr.stroke-width]="router.url === '/favourite' ? '3' : '1'" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-star-icon lucide-star">
                <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"/>
        </svg>
    </button>
    `,
    styles: []
})

export class FavouriteComponent {

    protected readonly router = inject(Router);
    private clicked : WritableSignal<boolean> = signal<boolean>(false);
    protected strokeColor : WritableSignal<"#FFC638"> = signal<"#FFC638">("#FFC638");
    protected strokeWidth : WritableSignal<"1" | "3"> = signal<"1" | "3">("1");

    public onClick() : void {
        this.clicked.update((clicked) => !clicked); //SI VERIFICA: AVVENUTA click

        this.router.navigate(["favourite"]);
    }

}
