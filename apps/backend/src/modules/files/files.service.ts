import { Injectable } from '@nestjs/common';

@Injectable()
export class FilesService {
  async upload() {
    return { message: 'Files service placeholder' };
  }
}
