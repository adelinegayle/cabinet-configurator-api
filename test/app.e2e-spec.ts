import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('GET /', () => {
    it('should return 200 status code', () => {
      return request(app.getHttpServer()).get('/').expect(200);
    });

    it('should return "Hello World!" message', () => {
      return request(app.getHttpServer())
        .get('/')
        .expect('Hello World!');
    });
  });

  describe('POST /cabinet/calculate', () => {
    it('should calculate cabinet and return dimensions', () => {
      const dto = {
        projectName: 'E2E Test Cabinet',
        width: 800,
        height: 720,
        depth: 560,
        boardThickness: 16,
      };

      return request(app.getHttpServer())
        .post('/cabinet/calculate')
        .send(dto)
        .expect(201)
        .expect((res) => {
          expect(res.body.projectName).toBe(dto.projectName);
          expect(res.body.dimensions).toBeDefined();
          expect(res.body.parts).toBeDefined();
          expect(res.body.totalMaterialArea).toBeGreaterThan(0);
        });
    });
  });
});
