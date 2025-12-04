import { Controller, Post, Body, Get } from '@nestjs/common';
import { CandidatesService } from './candidates.service';
import { CreateCandidateDto } from './dto/create-candidate.dto';
import { Candidate } from './entities/candidate.entity';

@Controller('candidates')
export class CandidatesController {
  constructor(private readonly candidatesService: CandidatesService) { }

  @Get()
  getCandidates(): Promise<Candidate[]> {
    return this.candidatesService.getCandidates();
  }

  @Post()
  createCandidate(@Body() dto: CreateCandidateDto): Promise<Candidate[]> {
    return this.candidatesService.processCandidate(dto);
  }
}
