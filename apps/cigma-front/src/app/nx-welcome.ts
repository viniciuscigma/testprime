import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CardModule } from 'primeng/card';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ButtonModule } from 'primeng/button';
import { InputMaskModule } from 'primeng/inputmask';

@Component({
  selector: 'app-nx-welcome',
  imports: [CommonModule, ButtonModule, PasswordModule, InputTextModule, CardModule, InputMaskModule],
  template: `
   <p-card header="Access">
  <form class="flex flex-col gap-4">
    
    <div class="flex flex-col gap-2">
      <label for="email" class="font-medium">Email</label>
      <input 
        pInputText 
        id="email" 
        type="email" 
        placeholder="example@cigma.com" 
        class="w-full"
      />
    </div>

    <div class="flex flex-col gap-2">
      <label for="nome" class="font-medium">Full Name</label>
      <input 
        pInputText 
        id="nome" 
        type="text" 
        placeholder="Enter your full name" 
        class="w-full"
      />
    </div>

    <div class="flex flex-col gap-2">
      <label for="telefone" class="font-medium">Phone</label>
      <p-inputMask 
        id="telefone" 
        mask="(99) 99999-9999" 
        placeholder="(11) 99999-9999" 
        styleClass="w-full"
      ></p-inputMask>
    </div>

    <div class="flex flex-col gap-2">
      <label for="nascimento" class="font-medium">Birth Date</label>
      <input 
        pInputText 
        id="nascimento" 
        type="date" 
        class="w-full"
      />
    </div>

    <div class="flex flex-col gap-2">
      <label for="cidade" class="font-medium">City</label>
      <input 
        pInputText 
        id="cidade" 
        type="text" 
        placeholder="Enter your city" 
        class="w-full"
      />
    </div>

    <div class="flex flex-col gap-2">
      <label for="observacoes" class="font-medium">Notes</label>
      <input 
        pInputText 
        id="observacoes" 
        type="text" 
        placeholder="Enter your notes..." 
        class="w-full"
      />
    </div>

    <div class="flex flex-col gap-2">
      <label for="password" class="font-medium">Password</label>
      <p-password 
        id="password" 
        [feedback]="false" 
        [toggleMask]="true" 
        styleClass="w-full" 
        inputStyleClass="w-full"
        [appendTo]="'body'"
      ></p-password>
    </div>

    <p-button 
      label="Sign In" 
      type="button"
      icon="pi pi-sign-in" 
      class="w-full mt-2" 
      styleClass="w-full"
    ></p-button>

    <div class="flex flex-col items-center gap-3 mt-4">
      <a href="#" class="text-sm text-primary no-underline hover:underline">Forgot password?</a>
      
      <div class="text-sm text-secondary">
        Don't have an account? 
        <a href="#" class="text-primary font-bold no-underline hover:underline">
          Sign up now
        </a>
      </div>
    </div>

  </form>
</p-card>
  `,
  styles: [],
  encapsulation: ViewEncapsulation.None,
})
export class NxWelcome {}
