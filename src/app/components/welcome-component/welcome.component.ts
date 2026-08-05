import { Component, OnInit, signal, WritableSignal } from "@angular/core";

@Component({
    selector: 'app-welcome',
    template:
    `
    <div class="flex flex-row items-center h-fit w-fit" >
        <button
                class="m-1 p-1 durations-300 transition-transform ease-out rounded-full hover:bg-gray-100 hover:cursor-pointer hover:scale-125"
                (click)="onClick()" >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="32" height="32" viewBox="0 0 24 24" fill="none"
                [attr.stroke]="strokeColor()" [attr.stroke-width]="strokeWidth()" stroke-linecap="round" stroke-linejoin="round"
                class="lucide lucide-user-icon lucide-user">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
            </svg>
        </button>

        @if(clicked()) {
            <label class="m-1 p-1" > Welcome {{ userLogged() }} </label>
        }
    </div>
    `,
    styles: []
})

export class WelcomeComponent implements OnInit {

    protected clicked : WritableSignal<boolean> = signal<boolean>(false);
    protected strokeColor : WritableSignal<"#1A2332"> = signal<"#1A2332">("#1A2332");
    protected strokeWidth : WritableSignal<"1" | "3"> = signal<"1" | "3">("1");
    protected userLogged : WritableSignal<string> = signal<string>("");

    public ngOnInit() : void { this.userLogged.set(localStorage.getItem(`USER LOGGED-IN : `)!); }

    protected onClick() : void {
        this.clicked.update((clicked) => !clicked); //SI VERIFICA: AVVENUTA click

        this.clicked()
        ? this.strokeWidth.set("3")
        : this.strokeWidth.set("1")
    }

}
