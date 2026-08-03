import { Component, computed, OnDestroy, OnInit, output, OutputEmitterRef } from "@angular/core";
import { FormControl, ReactiveFormsModule } from "@angular/forms";
import { debounceTime, Subject, takeUntil } from "rxjs";
import { cva } from "class-variance-authority";

@Component({
    selector: 'app-navbar',
    template:
    `
    <div>
        <input class="h-12.5 w-187.5 m-6.25 p-2.5
                      border-solid border-[#97CE4C] border-2 rounded-3xl
                      bg-[#1A2332]
                      text-sm font-light text-[#F2F2F2]"
               placeholder=" Cerca Personaggio ... "
               type="text"
               [formControl]="textSearched" >
    </div>
    `,
    styles: [],
    imports: [ ReactiveFormsModule ]
})

export class NavbarComponent implements OnInit, OnDestroy {

    public textSearched : FormControl<string> = new FormControl();
    public textEmitted : OutputEmitterRef<string> = output<string>();
    private destroy$ : Subject<void> = new Subject<void>();

    public navbarClass = computed(() => navbarStyles({}));

    ngOnInit() : void {
        this.textSearched.valueChanges
        .pipe(
            debounceTime(500),
            takeUntil(this.destroy$)
        )
        .subscribe({
            next: ((text : string) => { this.textEmitted.emit(text); }),
            error: ((error) => { console.log(`[NavbarComponent]: ${error}`); }),
            complete: (() => {})
        })
    }

    ngOnDestroy() : void {
        this.destroy$.next();
        this.destroy$.complete();
    }

}



export const navbarStyles = cva (
    "flex items-center justify-center",
    {
        variants: {}
    }
)
