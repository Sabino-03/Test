import { Component, inject, signal } from "@angular/core";
import { debounce, form, FormField, required } from "@angular/forms/signals";
import { Router } from "@angular/router";
import { ButtonComponent } from "../button-component/button.component";
import { EnterModel } from "../../models/enter";

@Component({
    selector: 'app-login',
    templateUrl: './login.html',
    styles: [],
    imports: [ FormField, ButtonComponent ]
})

export class LogInComponent {

    private router = inject(Router);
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

    onSubmit() : void {
        //console.log(`[LoginComponent]: formGroup = ${this.enterForm().value()}`);
        this.router.navigate(["home"]);
    }

    
    onClickRedirect() : void { this.router.navigate([""]); }

}
