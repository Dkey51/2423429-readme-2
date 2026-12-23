import { Injectable } from '@nestjs/common';

import { HttpService } from '../http/http.service';
import { CreatePostDto } from '../dto/create-post.dto';

const BLOG_KEY = 'gateway.blogServiceUrl';
const USER_KEY = 'gateway.userServiceUrl';
const COMMENT_KEY = 'gateway.commentServiceUrl';
const LIKE_KEY = 'gateway.likeServiceUrl';

export interface PostPayload {
  id: string;
  authorId: string;
  [key: string]: unknown;
}

export interface PostListPayload {
  entities: PostPayload[];
  totalPages: number;
  totalItems: number;
  currentPage: number;
  itemsPerPage: number;
}

@Injectable()
export class PostsService {
  constructor(private readonly httpService: HttpService) {}

  public async getAllPosts(query: Record<string, unknown>) {
    const data = await this.httpService.request<PostListPayload>(BLOG_KEY, '/api/posts', {
      params: query,
    });

    const entities = await Promise.all(data.entities.map((post) => this.enrichPost(post)));
    return { ...data, entities };
  }

  public async getPostDetails(id: string) {
    const [post, comments] = await Promise.all([
      this.httpService.request<PostPayload>(BLOG_KEY, `/api/posts/${id}`),
      this.httpService.request<unknown[]>(COMMENT_KEY, '/api/comments', {
        params: { postId: id },
      }),
    ]);

    const enriched = await this.enrichPost(post);
    return { ...enriched, comments };
  }

  public async createPost(dto: CreatePostDto, userId: string) {
    return this.httpService.request<PostPayload>(BLOG_KEY, '/api/posts', {
      method: 'POST',
      data: { ...dto, authorId: userId },
    });
  }

  public async updatePost(id: string, dto: Partial<CreatePostDto>) {
    return this.httpService.request<PostPayload>(BLOG_KEY, `/api/posts/${id}`, {
      method: 'PATCH',
      data: dto,
    });
  }

  public async deletePost(id: string) {
    return this.httpService.request<void>(BLOG_KEY, `/api/posts/${id}`, {
      method: 'DELETE',
    });
  }

  private async enrichPost(post: PostPayload) {
    const [likes, comments, author] = await Promise.all([
      this.httpService.request<unknown[]>(LIKE_KEY, '/api/likes', {
        params: { postId: post.id },
      }),
      this.httpService.request<unknown[]>(COMMENT_KEY, '/api/comments', {
        params: { postId: post.id },
      }),
      this.httpService.request<unknown>(USER_KEY, `/api/users/${post.authorId}`),
    ]);

    return {
      ...post,
      likesCount: likes.length,
      commentsCount: comments.length,
      author,
    };
  }
}
