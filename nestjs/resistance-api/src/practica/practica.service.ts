import { Injectable } from '@nestjs/common';

@Injectable()
export class PracticaService {
  evaluarEstudiante(body: {
    nombre: string;
    apellido: string;
    edad: number;
    nota1: number;
    nota2: number;
    nota3: number;
  }) {
    const n1 = Number(body.nota1);
    const n2 = Number(body.nota2);
    const n3 = Number(body.nota3);
    const promedio = Number(((n1 + n2 + n3) / 3).toFixed(2));
    const aprobado = promedio >= 8;

    return {
      nombre: body.nombre,
      apellido: body.apellido,
      edad: body.edad,
      notas: [n1, n2, n3],
      promedio,
      aprobado,
      estado: aprobado ? 'Aprobado' : 'Reprobado',
    };
  }

  saludar(nombre: string) {
    return { mensaje: `Hola ${nombre}` };
  }

  sumar(numero1: number | string, numero2: number | string) {
    const resultado = Number(numero1) + Number(numero2);
    return { resultado };
  }

  calculadora(body: { a?: number; b?: number; operacion?: string }) {
    const a = Number(body?.a ?? 0);
    const b = Number(body?.b ?? 0);
    switch (body?.operacion) {
      case 'resta':
        return { resultado: a - b };
      case 'multiplicacion':
        return { resultado: a * b };
      case 'division':
        return { resultado: b !== 0 ? a / b : null };
      default:
        return { resultado: a + b };
    }
  }

  tablaMultiplicar(numero: number | string, hasta: number | string = 10) {
    const base = Number(numero);
    const limite = Number(hasta) || 10;
    const tabla: string[] = [];
    for (let i = 1; i <= limite; i++) {
      tabla.push(`${base} x ${i} = ${base * i}`);
    }
    return { numero: base, hasta: limite, tabla };
  }

  promedio(numeros: number[] = []) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
      return { promedio: 0 };
    }
    const suma = numeros.reduce((acc, val) => acc + Number(val), 0);
    return { promedio: suma / numeros.length };
  }

  areaTriangulo(base: number | string, altura: number | string) {
    const area = (Number(base) * Number(altura)) / 2;
    return { area };
  }
}