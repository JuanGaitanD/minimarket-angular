import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { ClientesService } from '../../servicios/clientes.service';

@Component({
  selector: 'app-clientes',
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './clientes.component.html',
  styleUrl: './clientes.component.css'
})
export class ClientesComponent {

  mostrarf=false;
  clientes: any;

  constructor(private scliente: ClientesService){}

  ngOnInit(){
    this.consultar();
  }

  //form amarra objeto
  fcliente = new FormGroup({
    nombre: new FormControl(''),
    telefono: new FormControl(''),
    correo: new FormControl('')
  })

  mostrarform(dato: number) {
    switch (dato) {
      case 0:
        this.mostrarf = false;
        break;
      case 1:
        this.mostrarf = true;
        break;
    }
  }

  consultar(){
    this.scliente.consultar().subscribe((resultado: any) => {
      this.clientes = resultado;
      console.log(this.clientes);
    })
  }

  guardar() {
    let obj = {
      nombre: this.fcliente.value.nombre,
      telefono: this.fcliente.value.telefono,
      correo: this.fcliente.value.correo
    }

    console.log(obj);
    

    this.scliente.insertar(obj).subscribe((datos: any) => {
      if (datos['resultado'] == 'OK') {
        //this.leer()
      }
    });
    //this.limpiar();
    this.mostrarform(0);
  }

}
