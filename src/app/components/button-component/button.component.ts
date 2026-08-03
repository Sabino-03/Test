import { Component, computed, input, InputSignal, output, OutputEmitterRef } from "@angular/core";
import { RouterLink } from "@angular/router";
import { cva } from "class-variance-authority";

@Component({
    selector: 'app-button',
    template:
    `
    <div>
        <button [class]="buttonClass()"
                [disabled]="disabled()"
                [type]="type()"
                (click)="onClick()" > {{ label() }} </button>
    </div>
    `,
    styles: [],
    imports: [ RouterLink ]
})

export class ButtonComponent {

    public disabled : InputSignal<boolean> = input(false);
    public label : InputSignal<string> = input.required();
    public size : InputSignal<"small" | "medium" | "large"> = input<"small" | "medium" | "large">("medium");
    public type : InputSignal<"button" | "reset" | "submit"> = input<"button" | "reset" | "submit">("button");
    public variant : InputSignal<"delete" | "dropDown" | "operations" | "search" | "setItem"> = input<"delete" | "dropDown" | "operations" | "search" | "setItem">("operations");
    public clicked : OutputEmitterRef<void> = output<void>();

    public buttonClass = computed(() => buttonStyles({
        size: this.size(),
        type: this.type(),
        variant: this.variant()
    }));

    onClick() : void {
        this.clicked.emit();
    }

}



export const buttonStyles = cva (
    "flex items-center justify-center cursor-pointer disabled:cursor-default text-[#F2F2F2] disabled:text-[#9CA3AF] rounded-xl",
    {
        variants: {
            size: {
                small: "h-7.5 w-25 px-3 text-[12.5 px] border-solid border-sm",
                medium: "h-10 px-5 text-[15 px] border-solid border-md",
                large: "h-12.5 w-100 px-7 text-[17.5 px] border-solid border-lg"
            },
            type: {
                button: "disabled:shadow-none hover:shadow-[0_5px_10px_rgba(0,0,0,0.7)] durations-300 transition-transform ease-out hover:scale-105",
                reset: "",
                submit: "disabled:shadow-none hover:shadow-[0_5px_10px_rgba(0,0,0,0.7)] durations-300 transition-transform ease-out hover:scale-105"
            },
            variant: {
                delete: "m-6.25 p-2.75 bg-[#EF4444] disabled:bg-red-100 hover:bg-red-700 border-[#EF4444]",
                dropDown: "bg-[#9CA3AF] disabled:bg-gray-100 hover:bg-gray-700 border-[#9CA3AF]",
                operations: "m-6.25 p-2.75 bg-[#6DC1E8] disabled:bg-blue-100 hover:bg-blue-700 disabled:shadow-none",
                search: "bg-[#97CE4C] disabled:bg-green-100 hover:bg-green-700 border-[#97CE4C]",
                setItem: "m-6.25 p-2.75 bg-[#FFC638] disabled:bg-yellow-100 hover:bg-yellow-700 disabled:shadow-none"
            }
        }
    }
)
