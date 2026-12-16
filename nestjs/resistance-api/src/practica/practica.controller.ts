import { Body, Controller, Post } from '@nestjs/common';
import { PracticaService } from './practica.service';
import { EstudianteDto } from './dto/estudiante.dto';

@Controller('practica')
export class PracticaController {
  constructor(private readonly practicaService: PracticaService) {}

  @Post('evaluar')
  evaluar(@Body() body: EstudianteDto) {
    return this.practicaService.evaluarEstudiante(body);
  }
}