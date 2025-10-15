import { Component } from '@angular/core';
import { VentasService } from '../../servicios/ventas.service';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { ClientesService } from '../../servicios/clientes.service';
import { VendedoresService } from '../../servicios/vendedores.service';
import { FormsModule } from '@angular/forms';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-ventas',
  imports: [CommonModule, FormsModule],
  templateUrl: './ventas.component.html',
  styleUrl: './ventas.component.css'
})
export class VentasComponent {

  cventas: any;
  cclientes: any;
  cvendedor: any;
  mostrarf = false;
  mostrarb = false;
  /////
  clientes = 0;
  vendedor = 0;
  fecha = "";
  total = 0;
  id_venta = 0;

  constructor(private sventas: VentasService, private http: HttpClient, private sclientes: ClientesService, private svendedor: VendedoresService) { }

  ngOnInit() {
    this.leer();
    this.leercliente();
    this.leervendedor();
  }

  leer() {
    this.sventas.consultar().subscribe((resultado: any) => {
      this.cventas = resultado;
      console.log(this.cventas);
    })
  }

  leercliente() {
    this.sclientes.consultar().subscribe((resultado: any) => {
      this.cclientes = resultado;
      console.log(this.cclientes);
    })
  }

  leervendedor() {
    this.svendedor.consultar().subscribe((resultado: any) => {
      this.cvendedor = resultado;
      console.log(this.cvendedor);
    })
  }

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

  guardar() {
    let obj = {
      id_cliente: Number(this.clientes),
      id_vendedor: Number(this.vendedor),
      fecha_venta: this.fecha,
      total: this.total
    }

    this.sventas.insertar(obj).subscribe((datos: any) => {
      if (datos['resultado'] == 'OK') {
        this.leer();
      }
    });
    this.limpiar();
    this.mostrarform(0);

  }

  limpiar() {
    this.clientes = 0;
    this.vendedor = 0;
    this.fecha = "";
    this.total = 0;
    this.id_venta = 0;
    this.mostrarb = false;
  }

  llenarformulario(id_venta: number, cliente: number, vendedor: number, fecha_venta: string, total: number) {
    this.clientes = cliente;
    this.vendedor = vendedor;
    this.fecha = fecha_venta;
    this.total = total;
    this.id_venta = id_venta;
    this.mostrarf = true;
    this.mostrarb = true;
  }
  editar() {
    let obj = {
      id_cliente: Number(this.clientes),
      id_vendedor: Number(this.vendedor),
      fecha_venta: this.fecha,
      total: this.total
    }
    this.sventas.editar(this.id_venta, obj).subscribe((datos: any) => {
      if (datos['resultado'] == 'OK') {
        this.leer();
      }
    });
    this.limpiar();
    this.mostrarform(0);
  }

  eliminar(id_venta: number) {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!"
    }).then((result) => {
      if (result.isConfirmed) {
        ///////////////
        this.sventas.eliminar(id_venta).subscribe((datos: any) => {
          if (datos['resultado'] == 'OK') {
            this.leer();
          }
        });
        ///////////////
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success"
        });
      }
    });
  }



}
