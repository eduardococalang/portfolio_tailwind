import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule} from '@angular/forms'
import emailjs, { type EmailJSResponseStatus } from '@emailjs/browser';
import { ToastrService } from 'ngx-toastr';


interface ContactForm{
  name:string;
  email:string;
  phone:string;
  message:string; 
}


@Component({
  selector: 'app-contact-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './contact-form.component.html',
  styleUrl: './contact-form.component.css'
})
export class ContactFormComponent {

  form: ContactForm = {
    name:'',
    email:'',
    phone:'',
    message:'', 

  }
  loading = false;
  constructor(private toastr: ToastrService) {}


  send(){
    console.log(this.form);

    emailjs.send(
      'service_umrgo7t', 
      'template_portfolio_25', 
      {...this.form},
      {
        publicKey:'LWPl6lwQiJ_CCVKfC',
      }
      ).then((response) => {
      console.log('SUCCESS!', response.status, response.text);
      this.toastr.success('Mensaje enviado correctamente');
      this.form = { name: '', email: '',phone: '', message: '' }; // Reset form
    })
    .catch((error) => {
      console.log('FAILED...', error);
      this.toastr.error('Error al enviar el mensaje. Intenta nuevamente.');
    })
    .finally(() => {
      this.loading = false;
    });

  }}
