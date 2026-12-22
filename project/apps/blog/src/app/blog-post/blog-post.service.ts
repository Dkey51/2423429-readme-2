import { Injectable, NotFoundException } from '@nestjs/common';
import { PaginationResult, PostStatus } from '@project/shared/app/types';
import { BlogPostRepository } from './blog-post.repository';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { BlogPostEntity } from './blog-post.entity';
import { BlogPostQuery } from './query/blog-post.query';
import { NotifyService } from '../notify/notify.service';

@Injectable()
export class BlogPostService {
  constructor(
    private readonly blogPostRepository: BlogPostRepository,
    private readonly notifyService: NotifyService,
  ) {}

  public async create(dto: CreatePostDto): Promise<BlogPostEntity> {
    const post = new BlogPostEntity({
      ...dto,
      status: PostStatus.Published,
      createdAt: new Date(),
      publishedAt: new Date(),
    });
    const savedPost = await this.blogPostRepository.save(post);

    await this.notifyService.publishNewPost({
      postId: savedPost.id,
      title: savedPost.title ?? savedPost.announceText ?? savedPost.type,
      announceText: savedPost.announceText,
      type: savedPost.type,
    });

    return savedPost;
  }

  public async findAll(query?: BlogPostQuery): Promise<PaginationResult<BlogPostEntity>> {
    return this.blogPostRepository.find(query);
  }

  public async findById(id: string): Promise<BlogPostEntity> {
    const existPost = await this.blogPostRepository.findById(id);
    if (!existPost) {
      throw new NotFoundException(`Post with id ${id} not found`);
    }
    return existPost;
  }

  public async update(id: string, dto: UpdatePostDto): Promise<BlogPostEntity> {
  const existPost = await this.findById(id);
  Object.assign(existPost, dto);
  return this.blogPostRepository.update(id, existPost);
}

  public async delete(id: string): Promise<void> {
    await this.findById(id);
    return this.blogPostRepository.deleteById(id);
  }
}
