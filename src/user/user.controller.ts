import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, ValidationPipe } from '@nestjs/common';
import { UserService } from './user.service';
import { UpdateUserDto } from './dto/update-user.dto';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    getUsers() {
        return this.userService.getUsers();
    }

    @Post()
    store(@Body(new ValidationPipe) body: UpdateUserDto) {
        return this.userService.create(body);
    }

    @Patch('/:userId')
    update(
        @Body(new ValidationPipe) updateuserDto: UpdateUserDto,
        @Param('userId', ParseIntPipe) userId: number
    ) {
        return this.userService.update(updateuserDto, userId);
    }

    @Get('/:userId')
    getUser(@Param('userId', ParseIntPipe) userId: number) {
        return this.userService.show(userId);
    }

    @Delete('/:userId')
    deleteUser(@Param('userId', ParseIntPipe) userId: number) {
        return this.userService.delete(userId);
    }
}
