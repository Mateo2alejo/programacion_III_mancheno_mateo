import { Body, Controller, Delete, Get, Param, Patch, Post, Put, Query } from '@nestjs/common';

@Controller()
export class AppController {
  // 1. POST /registro/alumnos (con tus datos)
  @Post('registro/alumnos')
  registrarAlumno() {
    return {
      nombre: 'Mateo',
      apellido: 'Mancheno',
      carrera: 'Desarrollo de Software',
    };
  }

  // 2. POST /crear/perfil
  @Post('crear/perfil')
  crearPerfil(@Body() body: any) {
    return {
      mensaje: 'Registro Incluido',
      nombre: body.nombre,
      apellido: body.apellido,
      edad: body.edad,
    };
  }

  // 3. GET /usuario/:id
  @Get('usuario/:id')
  obtenerUsuario(@Param('id') id: string) {
    return {
      id: id,
      nombre: 'Mateo',
      apellido: 'Mancheno',
      carrera: 'Desarrollo de Software',
    };
  }

  // 4. GET /ordenes?estado=...&pagado=...
  @Get('ordenes')
  obtenerOrdenes(@Query('estado') estado: string, @Query('pagado') pagado: string) {
    return {
      estado,
      pagado,
    };
  }

  // 5. PUT /modificar/perfil/:id
  @Put('modificar/perfil/:id')
  actualizarPerfil(@Param('id') id: string, @Body() body: any) {
    return {
      mensaje: 'Registro Modificado',
      id: id,
      nombre: body.nombre,
      apellido: body.apellido,
      edad: body.edad,
    };
  }

  // 6. PATCH /modificar-edad/perfil/:id
  @Patch('modificar-edad/perfil/:id')
  actualizarEdad(@Param('id') id: string, @Body('edad') edad: number) {
    return {
      mensaje: 'Registro Modificado',
      id: id,
      nombre: 'Mateo',
      apellido: 'Mancheno',
      edad: edad,
    };
  }

  // 7. DELETE /borrar/perfil/:id
  @Delete('borrar/perfil/:id')
  eliminarPerfil(@Param('id') id: string) {
    return {
      mensaje: 'Registro Eliminado Satisfactoriamente',
      id: id,
      nombre: 'Mateo',
      apellido: 'Mancheno',
      edad: 20,
    };
  }
}