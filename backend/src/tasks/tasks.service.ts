import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsOrder, FindOptionsWhere, ILike, Repository } from 'typeorm';
import { CreateTaskDto } from './dto/create-task.dto';
import { QueryTaskDto } from './dto/query-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { Task, TaskStatus } from './task.entity';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task) private readonly repo: Repository<Task>,
  ) {}

  async findAll(userId: number, query: QueryTaskDto) {
    const { search, status, priority, sort, page, limit } = query;

    const where: FindOptionsWhere<Task> = { userId };
    if (status) where.status = status;
    if (priority) where.priority = priority;
    // karakter % _ \ dianggap teks biasa
    if (search) where.title = ILike(`%${search.replace(/[\\%_]/g, '\\$&')}%`);

    let order: FindOptionsOrder<Task> = { createdAt: 'DESC' };
    if (sort === 'due_asc') order = { dueDate: { direction: 'ASC', nulls: 'LAST' } };
    if (sort === 'due_desc') order = { dueDate: { direction: 'DESC', nulls: 'LAST' } };

    const [data, total] = await this.repo.findAndCount({
      where,
      order: { ...order, id: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async stats(userId: number) {
    const count = (status?: TaskStatus) =>
      this.repo.countBy(status ? { userId, status } : { userId });

    const [total, todo, inProgress, done] = await Promise.all([
      count(),
      count(TaskStatus.TODO),
      count(TaskStatus.IN_PROGRESS),
      count(TaskStatus.DONE),
    ]);
    return { total, todo, inProgress, done };
  }

  async findOne(userId: number, id: number) {
    const task = await this.repo.findOneBy({ id, userId });
    if (!task) throw new NotFoundException('Tugas tidak ditemukan');
    return task;
  }

  create(userId: number, dto: CreateTaskDto) {
    return this.repo.save(this.repo.create({ ...dto, userId }));
  }

  async update(userId: number, id: number, dto: UpdateTaskDto) {
    const task = await this.findOne(userId, id);
    const changes = Object.fromEntries(
      Object.entries(dto).filter(([, value]) => value !== undefined),
    );
    return this.repo.save(Object.assign(task, changes));
  }

  async remove(userId: number, id: number) {
    const task = await this.findOne(userId, id);
    await this.repo.remove(task);
    return { message: 'Tugas berhasil dihapus' };
  }
}