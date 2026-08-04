import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal, WritableSignal } from "@angular/core";
import { map, Observable, of, switchMap, toArray } from "rxjs";
import { UserInfo, UserMod } from "../models/user";

@Injectable({providedIn: 'root'})
export class AuthService {

    private http = inject(HttpClient);
    private readonly apiUrl : string = `https://jsonplaceholder.typicode.com/users/`;
    private userFound : WritableSignal<UserMod | null> = signal<UserMod | null>(null);
    private userLogged : WritableSignal<string> = signal<string>("");
    private tokenAuthService : WritableSignal<boolean> = signal<boolean>(false);
    private tokenLocalStorage : WritableSignal<string | null> = signal<string | null>(null);

    constructor() {
        this.tokenLocalStorage.set(localStorage.getItem(`USER LOGGED-IN : `) || null);
        this.tokenLocalStorage() ? this.tokenAuthService.set(true) : this.tokenAuthService.set(false)
    }

    private mapUserInfoToUserMod() : Observable<UserMod[]> {
        return this.http.get<UserInfo[]>(this.apiUrl)
        .pipe(
            switchMap((users : UserInfo[]) => users),
            map((user : UserInfo) => {
                return { UserName: user.username, PassWord: user.id.toString() }
            }),
            toArray()
        )
    }

    getTokenAuthService() : boolean { return this.tokenAuthService(); }

    getTokenLocalStorage() : string | null { return this.tokenLocalStorage(); }

    logInAuthentication(username: string, password: string) : Observable<string | null> {
        return of({ UserName: username, PassWord: password })
        .pipe(
            switchMap(() => {
                return this.mapUserInfoToUserMod()
            }),
            map((userList : UserMod[]) => {
                this.userFound.set(userList.find(listOf => listOf.UserName === username) || null);

                if(this.userFound())
                    if(this.userFound()?.PassWord === password) {
                        this.userLogged.set(this.userFound()?.UserName!);
                        this.tokenAuthService.set(true);
                        this.tokenLocalStorage.set(this.userLogged());
                        localStorage.setItem(`USER LOGGED-IN : `, `${this.userLogged()}`);
                    }
                    else
                        throw new Error('Credenziali Errate');
                else
                    throw new Error('Credenziali Errate');

                return this.tokenAuthService() ? this.userLogged() : null
            })
        )
    }

    logOutExit() : void {
        this.tokenAuthService.set(false);
        this.tokenLocalStorage.set(null);
        localStorage.removeItem(`USER LOGGED-IN : `);
    }

}
