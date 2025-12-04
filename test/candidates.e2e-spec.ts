import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';
import { environment } from '../src/environments/environment';
import { SENIORITY_LEVELS } from '@common/constants/seniority.constants';
import { validationPipeConfig } from '../src/common/config/validation.config';
import { Repository } from 'typeorm';
import { Candidate } from '../src/candidates/entities/candidate.entity';
import { getRepositoryToken } from '@nestjs/typeorm';

describe('Candidates API (e2e)', () => {
  let app: INestApplication;
  let candidateRepository: Repository<Candidate>;

  const validCandidate = {
    name: 'John',
    surname: 'Doe',
    seniority: SENIORITY_LEVELS[0],
    years: 6,
    availability: true,
  };

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    app.setGlobalPrefix(environment.globalPrefix);
    app.useGlobalPipes(new ValidationPipe(validationPipeConfig));
    await app.init();

    candidateRepository = moduleFixture.get<Repository<Candidate>>(getRepositoryToken(Candidate));
  });

  beforeEach(async () => {
    await candidateRepository.clear();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('POST /api/candidates', () => {
    it('should process candidate successfully', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/candidates')
        .send(validCandidate)
        .expect(201);

      expect(response.body).toBeInstanceOf(Array);
      expect(response.body.length).toBe(1);
      expect(response.body[0]).toMatchObject(validCandidate);
      expect(response.body[0].id).toBeDefined();
    });

    it('should validate required fields', () => {
      return request(app.getHttpServer())
        .post('/api/candidates')
        .send({ name: 'John' })
        .expect(400);
    });

    it('should validate seniority enum', () => {
      return request(app.getHttpServer())
        .post('/api/candidates')
        .send({ ...validCandidate, seniority: 'invalid' })
        .expect(400);
    });

    it('should reject extra properties', () => {
      return request(app.getHttpServer())
        .post('/api/candidates')
        .send({ ...validCandidate, extraField: 'not allowed' })
        .expect(400);
    });
  });
});
