import {
    Controller,
    Get,
    Post,
    Patch,
    Put,
    Delete,
    Param,
    Query,
    Body,
    Req,
    ParseIntPipe,
    Headers,
    Ip,
    DefaultValuePipe,
    ValidationPipe,
} from '@nestjs/common';
import { CreateUserDto } from './dtos/create-user.dto';
import { GetUsersParamDto } from './dtos/get-users.param.dto';
import { PatchUserDto } from './dtos/patch-user.dto';

@Controller('users')
export class UsersController {

    @Get('/:id?')
    public getUsers(
        @Param() getUsersParamDto: GetUsersParamDto,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    ) {
        console.log(getUsersParamDto);

        return 'You sent a get request to users endpoints';
    }

    // @Get('/:id?')
    // public getUsers(
    //     @Param('id', ParseIntPipe) id: number | undefined,
    //     @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    //     @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    // ) {
    //     console.log(limit);
    //     console.log(page);
    //     return 'You sent a get request to users endpoints';
    // }

    // @Post()
    // public createUsers(
    //     @Body(new ValidationPipe()) request: CreateUserDto,
    //     @Headers() headers: any,
    //     @Ip() ip: string,
    // ) {
    //     console.log(request);
    //     console.log(headers);
    //     console.log(ip);
    //     return "You sent a post request to users endpoints";
    // }

    @Post()
    public createUsers(
        @Body() createUserDto: CreateUserDto) {
        console.log(createUserDto);
        console.log(typeof createUserDto);
        console.log(createUserDto instanceof CreateUserDto);
        return "You sent a post request to users endpoints";
    }

    @Patch()
     public patchUser(@Body() patchUserDto: PatchUserDto) {
        return patchUserDto;
     }

}
