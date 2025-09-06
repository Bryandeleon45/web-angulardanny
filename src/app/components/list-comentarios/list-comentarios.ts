import { Component } from '@angular/core';
import{Comentario } from '../../interfaces/comentario';
import { NgForOf } from '@angular/common';

@Component({
  selector: 'app-list-comentarios',
  imports: [ NgForOf],
  templateUrl: './list-comentarios.html',
  styleUrl: './list-comentarios.css'
})
export class ListComentarios {

listaComentarios: Comentario[] = [
  { titulo: 'Comentario 1', 'creador': 'Usuario1', texto: 'Este es el primer comentario', fechaCreacion: new Date('2025-08-28') },
  { titulo: 'Comentario 2', 'creador': 'Usuario2', texto: 'Este es el segundo comentario', fechaCreacion: new Date('2025-08-29') },
  { titulo: 'Comentario 3', 'creador': 'Usuario3', texto: 'Este es el tercer comentario', fechaCreacion: new Date('2025-08-30') }
];

}
