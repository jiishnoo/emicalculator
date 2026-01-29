import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-landingpage',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './landingpage.html',
  styleUrls: ['./landingpage.css']
})
export class Landingpage {

  loanAmount = 0;
  interestRate = 0;
  tenure = 0;
  emi = 0;

  calculateEMI() {
    const r = this.interestRate / 12 / 100;
    const n = this.tenure;

    if (r === 0 || n === 0) {
      this.emi = 0;
      return;
    }

    this.emi = (this.loanAmount * r * Math.pow(1 + r, n)) /
               (Math.pow(1 + r, n) - 1);

    this.emi = Math.round(this.emi);
  }
}
