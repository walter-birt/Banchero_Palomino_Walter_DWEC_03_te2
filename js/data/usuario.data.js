import { Usuario } from "../models/usuario.model.js";
const jsonUsuarios = `[   
   {
      "id":1,
      "nombre" : "Iker",
      "apellido" : "Arana",
      "usuario":"iarana",
      "contrasenia":"1234Abcd"
   },
   {
      "id":2,
      "nombre" : "Ander",
      "apellido" : "Goikoetxea",
      "usuario":"agoikoetxea",
      "contrasenia":"5678Efgh"
   },

   {
      "id":3,
      "nombre" : "Jokin",
      "apellido" : "Olano",
      "usuario":"jolano",
      "contrasenia":"9012Ijkl"
   }
]`;

const usuarios_db = JSON.parse(jsonUsuarios);
export const USUARIO_BBDD = [];

//Guardando cada registro en USUARIO_BBDD
usuarios_db.forEach(function(registro) {
    USUARIO_BBDD.push(
        new Usuario(
            registro.id,
            registro.nombre,
            registro.apellido,
            registro.usuario,
            registro.contrasenia,

        )
    );
});
