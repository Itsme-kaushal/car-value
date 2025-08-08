import { Injectable } from '@nestjs/common';
import { InjectRepository} from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { UpdateUserDto } from './dto/update-user.dto';
import { User } from './entity/user.entity';

@Injectable()
export class UserService {
    constructor(
        @InjectRepository(User)
        private userRepository: Repository<User>,
    ) {}

    getUsers() {
        return this.userRepository.find();
    }
    create(createuserDto: UpdateUserDto) {
        return this.userRepository.save(createuserDto);
    }
    update(body: Partial<UpdateUserDto>, userId: number) {
        return this.userRepository.update(userId, body);
    }
    show( userId: number) {
        return this.userRepository.findOne({where :{id: userId}});
    }

    delete( userId: number) {
        return this.userRepository.delete(userId);
    }

    findByEmail(email: string) {
        return this.userRepository.findOne({ where: { email } });
    }
}
