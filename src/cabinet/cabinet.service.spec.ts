import { Test, TestingModule } from '@nestjs/testing';
import { CabinetService } from './cabinet.service';

describe('CabinetService', () => {
  let service: CabinetService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CabinetService],
    }).compile();

    service = module.get<CabinetService>(CabinetService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('calculateCabinet', () => {
    it('should calculate cabinet dimensions correctly', () => {
      const dto = {
        projectName: 'Base Cabinet A',
        width: 800,
        height: 720,
        depth: 560,
        boardThickness: 16,
      };

      const result = service.calculateCabinet(dto);

      expect(result.projectName).toBe('Base Cabinet A');
      expect(result.dimensions).toEqual({
        width: 800,
        height: 720,
        depth: 560,
        boardThickness: 16,
      });
      expect(result.parts.length).toBe(5);
      expect(result.parts[0].name).toBe('Left Side');
      expect(result.totalMaterialArea).toBeGreaterThan(0);
    });

    it('should include all required cabinet parts', () => {
      const dto = {
        projectName: 'Test Cabinet',
        width: 600,
        height: 800,
        depth: 500,
        boardThickness: 18,
      };

      const result = service.calculateCabinet(dto);
      const partNames = result.parts.map((p) => p.name);

      expect(partNames).toContain('Left Side');
      expect(partNames).toContain('Right Side');
      expect(partNames).toContain('Bottom');
      expect(partNames).toContain('Top Rail');
      expect(partNames).toContain('Back');
    });

    it('should calculate material area correctly', () => {
      const dto = {
        projectName: 'Measurement Test',
        width: 1000,
        height: 1000,
        depth: 1000,
        boardThickness: 20,
      };

      const result = service.calculateCabinet(dto);

      expect(result.totalMaterialArea).toBeDefined();
      expect(typeof result.totalMaterialArea).toBe('number');
    });
  });
});
