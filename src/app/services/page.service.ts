import { Injectable, signal, WritableSignal } from "@angular/core";

@Injectable({providedIn: 'root'})
export class PageService {

    private page : WritableSignal<number> = signal<number>(0);

    public getPage() : number { return this.page(); }

    public addPage() : number {
        this.page.update((page : number) => ++page);
        return this.page();
    }

    public subtractPage() : number {
        this.page.update((page : number) => {
            if(page > 0)
                --page ;
            return page;
        });

        return this.page();
    }

}
