import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackBarService } from '../../services/snackBar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent {
  constructor(private _snackBar:SnackBarService){}

onSubmit(form:NgForm){
  
 
    console.log(form.value);
    form.reset();

    this._snackBar.openSnackBar('Flight Booking Successful...');

}
}
