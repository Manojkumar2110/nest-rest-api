import { Injectable } from '@nestjs/common';
import type { Prisma, Employee } from '../.prisma/client/client';
import { Role } from '../.prisma/client/client';
import { DatabaseService } from 'src/database/database.service';
@Injectable()
export class EmployeeService {
  constructor(private readonly databaseService: DatabaseService) { }

  async create(createEmployeeDto: Prisma.EmployeeCreateInput) {
    return this.databaseService.employee.create({
      data: createEmployeeDto,
    });
  }

  async findAll(role?: Role) {
    if (role) {
      return this.databaseService.employee.findMany({
        where: { role: { equals: role } },
      });
    }
    return this.databaseService.employee.findMany();
  }

  async findOne(id: number) {
    return this.databaseService.employee.findUnique({
      where: { id },
    });
  }

  async update(id: number, updateEmployeeDto: Prisma.EmployeeUpdateInput) {
    return this.databaseService.employee.update({
      where: { id },
      data: updateEmployeeDto,
    });
  }

  async remove(id: number) {
    try {
      return this.databaseService.employee.delete({
        where: { id },
      });
    } catch (error: any) {
      if (error.code === 'P2025') {
        throw new Error(`Employee with id ${id} not found`);
      }
      throw error;
    }
  }
}
