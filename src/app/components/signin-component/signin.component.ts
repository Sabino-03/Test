import { Component, inject, signal } from "@angular/core";
import { debounce, email, form, FormField, max, min, minLength, pattern, required, validate } from "@angular/forms/signals";
import { Router } from "@angular/router";
import { ButtonComponent } from "../button-component/button.component";
import { RegisterModel } from "../../models/register";

@Component({
    selector: 'app-signin',
    templateUrl: './signin.html',
    styles: [],
    imports: [ FormField, ButtonComponent ]
})

export class SignInComponent {

    private router = inject(Router);
    private userCounter : number = 0;
    private readonly INITIAL_STATE : RegisterModel = {
        name: "",
        surname: "",
        age: "",
        email: "",
        username: "",
        password: "",
        passwordConfirm: "",
        acceptTerms: false
    };

//1. MODELLO: VALORI DI INIZIO (signal)
    private registerModel = signal<RegisterModel>({
        name: "",
        surname: "",
        age: "",
        email: "",
        username: "",
        password: "",
        passwordConfirm: "",
        acceptTerms: false
    });

//2. FORM: AVVOLGE IL MODELLO, INTRODUCE LE REGOLE
    public registerForm = form(this.registerModel, (schemaPath) => {
        //Nome: OBBLIGATORIO
        debounce(schemaPath.name, 500);
        required(schemaPath.name, { message: "CAMPO 'Nome' OBBLIGATORIO" });

        //Cognome: OBBLIGATORIO
        debounce(schemaPath.surname, 500);
        required(schemaPath.surname, { message: "CAMPO 'Cognome' OBBLIGATORIO" });

        //ETÀ: OBBLIGATORIO, min18, max99, SOLO NUMERI
        required(schemaPath.age, { message: "CAMPO 'Età' OBBLIGATORIO" });
        min(schemaPath.age, 18, { message: "MINIMO 18 ANNI" });
        max(schemaPath.age, 99, { message: "MASSIMO 99 ANNI" });
        pattern(schemaPath.age, /^[0-9]/, { message: "ACCETTA SOLO NUMERI" });

        //E-Mail
        required(schemaPath.email, { message: "CAMPO 'E-Mail' OBBLIGATORIO" });
        email(schemaPath.email, { message: "FORMATO NON VALIDO" });

        //UserName: OBBLIGATORIO, 5-15, NO SPAZI, SOLO a-z
        required(schemaPath.username, { message: "CAMPO 'UserName' OBBLIGATORIO" });
        minLength(schemaPath.username, 5, { message: "MIN 5 CARATTERI" });
        pattern(schemaPath.username, /^[a-z]/, { message: "ACCETTA SOLO a-z" });

        //PassWord: OBBLIGATORIO, min5, NO SPAZI, SOLO LETTERE E NUMERI
        required(schemaPath.password, { message: "CAMPO 'PassWord' OBBLIGATORIO" });
        minLength(schemaPath.password, 5, { message: "MIN 5 CARATTERI" });
        pattern(schemaPath.password, /^[a-zA-Z0-9]/, { message: "ACCETTA SOLO LETTERE E NUMERI" });

        //PassWord Confirm: OBBLIGATORIO, validate
        required(schemaPath.passwordConfirm, { message: "CONFERMARE: CAMPO 'PassWord Confirm' OBBLIGATORIO" });
        validate(schemaPath.passwordConfirm, ({valueOf}) => {
            return valueOf(schemaPath.password) === valueOf(schemaPath.passwordConfirm)
            ? undefined
            : { kind: "mismatch", message: "CAMPO 'PassWord' E CAMPO 'PassWord Confirm' NON COINCIDONO" }
        });

        //Accept Terms: OBBLIGATORIO
        required(schemaPath.acceptTerms, { message: "ACCETTA TERMINI" });
    });

    clearFields() : void { this.registerForm().reset(this.INITIAL_STATE); }

    onSubmit() : void {
        if(this.registerForm().valid()) {
            ++this.userCounter;

            let userData = {
                name: this.registerForm.name().value(),
                surname: this.registerForm.surname().value(),
                age: this.registerForm.age().value(),
                email: this.registerForm.email().value(),
                username: this.registerForm.username().value(),
                password: this.registerForm.password().value(),
                passwordConfirm: this.registerForm.passwordConfirm().value(),
                acceptTerms: this.registerForm.acceptTerms().value()
            }

            localStorage.setItem(`UTENTE ${this.userCounter}, USERNAME`, `${userData.username}`);
            localStorage.setItem(`UTENTE ${this.userCounter}, PASSWORD`, `${userData.password}`);

            this.router.navigate(["home"]);
        }
    }

    onClickRedirect() : void { this.router.navigate(["enter"]); }

}
