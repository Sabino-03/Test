import { Component, inject, signal, WritableSignal } from "@angular/core";
import { Router } from "@angular/router";

@Component({
    selector: 'app-home',
    template:
    `
    <button
            class="m-1 p-1 durations-300 transition-transform ease-out rounded-full hover:bg-gray-100 hover:cursor-pointer hover:scale-125"
            (click)="onClick()" >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32" height="32" viewBox="0 0 24 24" fill="none"
            [attr.stroke]="strokeColor()" [attr.stroke-width]="router.url === '/home' ? '3' : '1'" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-house-icon lucide-house">
                <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
                <path d="M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
        </svg>
    </button>
    `,
    styles: []
})

export class HomeComponent {

    protected readonly router = inject(Router);
    private clicked : WritableSignal<boolean> = signal<boolean>(false);
    protected strokeColor : WritableSignal<"#1A2332"> = signal<"#1A2332">("#1A2332");
    protected strokeWidth : WritableSignal<"1" | "3"> = signal<"1" | "3">("1");

    protected onClick() : void {
        this.clicked.update((clicked) => !clicked); //SI VERIFICA: AVVENUTA click

        this.router.navigate(["home"]);
    }

}
