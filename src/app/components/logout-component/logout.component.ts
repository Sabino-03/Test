import { Component, inject, signal, WritableSignal } from "@angular/core";
import { Router } from "@angular/router";
import { AuthService } from "../../services/auth.service";

@Component({
    selector: 'app-logout',
    template:
    `
    <button
            class="m-1 p-1 durations-300 transition-transform ease-out rounded-full hover:bg-red-100 hover:cursor-pointer hover:scale-125"
            (click)="onClick()" >
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="32" height="32" viewBox="0 0 24 24" fill="none"
            [attr.stroke]="strokeColor()" [attr.stroke-width]="strokeWidth()" stroke-linecap="round" stroke-linejoin="round"
            class="lucide lucide-log-out-icon lucide-log-out">
                <path d="m16 17 5-5-5-5"/><path d="M21 12H9"/><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
        </svg>
    </button>
    `,
    styles: []
})

export class LogOutComponent {

    protected readonly router = inject(Router);
    private readonly authService = inject(AuthService);
    private clicked : WritableSignal<boolean> = signal<boolean>(false);
    protected strokeColor : WritableSignal<"#EF4444"> = signal<"#EF4444">("#EF4444");
    protected strokeWidth : WritableSignal<"1" | "3"> = signal<"1" | "3">("1");

    protected onClick() : void {
        this.clicked.update((clicked) => !clicked); //SI VERIFICA: AVVENUTA click

        this.authService.logOutExit();
        this.router.navigate([""]);
    }

}
