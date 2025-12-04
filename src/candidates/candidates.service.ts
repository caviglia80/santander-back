import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { Candidate } from './entities/candidate.entity';

@Injectable()
export class CandidatesService {
  constructor(
    @InjectRepository(Candidate)
    private readonly candidateRepository: Repository<Candidate>,
  ) { }

  async processCandidate(dto: CreateCandidateDto): Promise<Candidate[]> {
    try {
      await this.candidateRepository.save(dto);
      return this.getCandidates();
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === '23505') {
        throw new ConflictException('Ya existe un candidato con ese nombre y apellido');
      }
      throw error;
    }
  }

  async getCandidates(): Promise<Candidate[]> {
    return this.candidateRepository.find();
  }
}
