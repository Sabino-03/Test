import { Injectable, signal, WritableSignal } from "@angular/core";

@Injectable({providedIn: 'root'})
export class PageService {

    private page : WritableSignal<number> = signal<number>(0);

    public getPage() : number { return this.page(); }

    public addPage() : void { this.page.update((page : number) => page++); }

    public subtractPage() : void {
        this.page.update((page : number) => {
            if(page > 0)
                page-- ;
            return page;
        });
    }

}
