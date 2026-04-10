import { Test, TestingModule } from '@nestjs/testing';
import { CabinetController } from './cabinet.controller';
import { CabinetService } from './cabinet.service';

describe('CabinetController', () => {
  let controller: CabinetController;
  let service: CabinetService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CabinetController],
      providers: [CabinetService],
    }).compile();

    controller = module.get<CabinetController>(CabinetController);
    service = module.get<CabinetService>(CabinetService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('calculate', () => {
    it('should call cabinetService.calculateCabinet with the provided DTO', () => {
      const dto = {
        projectName: 'Test Cabinet',
        width: 800,
        height: 720,
        depth: 560,
        boardThickness: 16,
      };

      const result = controller.calculate(dto);

      expect(result).toBeDefined();
      expect(result.projectName).toBe(dto.projectName);
      expect(result.dimensions).toEqual({
        width: 800,
        height: 720,
        depth: 560,
        boardThickness: 16,
      });
    });
  });
});
