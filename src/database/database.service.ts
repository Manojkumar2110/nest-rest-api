import { Injectable, OnModuleInit } from '@nestjs/common';
import 'dotenv/config';
import type { PrismaClient as PrismaClientType } from '../.prisma/client/client';

@Injectable()
export class DatabaseService implements OnModuleInit {
  private prismaClient: PrismaClientType;

  async onModuleInit() {
    // Use dynamic import to avoid module format issues
    const { PrismaClient } = await import('../.prisma/client/client');
    this.prismaClient = new PrismaClient({
      datasources: {
        db: {
          url: process.env.DATABASE_URL,
        },
      },
    });
    await this.prismaClient.$connect();
  }

  get employee() {
    return this.prismaClient.employee;
  }
}
