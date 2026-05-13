import { Component, HostListener } from '@angular/core';

@Component({
  selector: 'app-calculator',
  templateUrl: './calculator.html',
  styleUrls: ['./calculator.scss']
})
export class CalculatorComponent {

  pantalla: string    = '0';
  expresion: string   = '';
  recienIgual: boolean = false;



  agregarNumero(numero: string): void {
    if (this.recienIgual) {
      this.pantalla    = numero;
      this.expresion   = '';
      this.recienIgual = false;
      return;
    }

    this.pantalla = this.pantalla === '0' ? numero : this.pantalla + numero;
  }

  agregarOperador(operador: string): void {
    this.recienIgual = false;
    this.expresion   = this.expresion + this.pantalla + ' ' + operador + ' ';
    this.pantalla    = '0';
  }

  agregarPunto(): void {
    if (this.pantalla.includes('.')) return;
    this.pantalla = this.pantalla + '.';
  }

  calcular(): void {
    if (this.expresion === '') return;

    const expresionCompleta: string = this.expresion + this.pantalla;

    let resultado: number = eval(expresionCompleta);
    resultado = parseFloat(resultado.toFixed(10));

    this.expresion   = expresionCompleta + ' =';
    this.pantalla    = String(resultado);
    this.recienIgual = true;
  }

  limpiar(): void {
    this.pantalla    = '0';
    this.expresion   = '';
    this.recienIgual = false;
  }

  borrarUltimo(): void {
    if (this.recienIgual) { this.limpiar(); return; }
    this.pantalla = this.pantalla.length <= 1 ? '0' : this.pantalla.slice(0, -1);
  }

  @HostListener('window:keydown', ['$event'])
  manejarTeclado(evento: KeyboardEvent): void {
    const t: string = evento.key;

    if (t >= '0' && t <= '9')            this.agregarNumero(t);
    else if (t === '+')                  this.agregarOperador('+');
    else if (t === '-')                  this.agregarOperador('-');
    else if (t === '*')                  this.agregarOperador('*');
    else if (t === '/') { evento.preventDefault(); this.agregarOperador('/'); }
    else if (t === '%')                  this.agregarOperador('%');
    else if (t === '.')                  this.agregarPunto();
    else if (t === 'Enter' || t === '=') this.calcular();
    else if (t === 'Backspace')          this.borrarUltimo();
    else if (t === 'Escape')             this.limpiar();
  }
}