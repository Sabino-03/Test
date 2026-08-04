import { Component, inject, signal, WritableSignal } from "@angular/core";
import { debounce, form, FormField, required } from "@angular/forms/signals";
import { Router } from "@angular/router";
import { ButtonComponent } from "../button-component/button.component";
import { EnterModel } from "../../models/enter";
import { AuthService } from "../../services/auth.service";

@Component({
    selector: 'app-login',
    templateUrl: './login.html',
    styles: [],
    imports: [ FormField, ButtonComponent ]
})

export class LogInComponent {

    private router = inject(Router);
    private authService = inject(AuthService);
    public errorLabel : WritableSignal<string> = signal<string>("");
    private readonly INITIAL_STATE : EnterModel = {
        username: "",
        password: ""
    };

//1. MODELLO: VALORI DI INIZIO (signal)
    private enterModel = signal<EnterModel>({
        username: "",
        password: ""
    });

//2. FORM: AVVOLGE IL MODELLO, INTRODUCE LE REGOLE
    public enterForm = form(this.enterModel, (schemaPath) => {
        //UserName: OBBLIGATORIO
        debounce(schemaPath.username, 500);
        required(schemaPath.username, { message: "CAMPO 'UserName' OBBLIGATORIO" });

        //PassWord: OBBLIGATORIO
        debounce(schemaPath.password, 500);
        required(schemaPath.password, { message: "CAMPO 'PassWord' OBBLIGATORIO" });
    });

    clearFields() : void { this.enterForm().reset(this.INITIAL_STATE); }

    onSubmit($event : Event | void) : void {
        $event?.preventDefault();

        this.authService.logInAuthentication(this.enterForm().value().username, this.enterForm().value().password)
        .subscribe({
            next: (userLogged : string | null) => {
                userLogged
                ? this.router.navigate(["home"])
                : null
            },
            error: (err) => {
                console.log('ERROR AuthService : ' + err);
                this.errorLabel.set(err);
            },
            complete: () => {
                console.log('completed AuthService');
                this.errorLabel.set("");
            }
        })
    }

    onClickRedirect() : void { this.router.navigate([""]); }

}
