import { Injectable } from '@nestjs/common';
import { CalculateCabinetDto } from './dto/calculate-cabinet.dto';
import { CabinetPart } from './interfaces/cabinet-part.interface';

const TOP_RAIL_HEIGHT = 100;

@Injectable()
export class CabinetService {
  calculateCabinet(dto: CalculateCabinetDto) {
    const { projectName, width, height, depth, boardThickness } = dto;

    const internalWidth = width - 2 * boardThickness;

    const parts: CabinetPart[] = [
      this.createPart('Left Side', depth, height, boardThickness),
      this.createPart('Right Side', depth, height, boardThickness),
      this.createPart('Bottom', internalWidth, depth, boardThickness),
      this.createPart('Top Rail', internalWidth, TOP_RAIL_HEIGHT, boardThickness),
      this.createPart('Back', internalWidth, height - boardThickness, boardThickness),
    ];

   const totalMaterialArea = Number(
      parts.reduce(
        (total, part) => total + part.materialArea * part.quantity,
        0,
      ).toFixed(4),
    );

    return {
      projectName,
      dimensions: {
        width,
        height,
        depth,
        boardThickness,
      },
      totalMaterialArea,
      parts,
      exportPayload: {
        projectName,
        totalMaterialArea,
        parts,
      },
    };
  }

  private createPart(
    name: string,
    width: number,
    height: number,
    thickness: number,
  ): CabinetPart {
    return {
      name,
      width,
      height,
      thickness,
      quantity: 1,
      materialArea: this.calculateMaterialArea(width, height),
    };
  }

  private calculateMaterialArea(width: number, height: number): number {
    return Number(((width * height) / 1000000).toFixed(4));
  }
}