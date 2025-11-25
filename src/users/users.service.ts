import { Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { NotFoundException } from '@nestjs/common';
@Injectable()
export class UsersService {
  private users=[
    {
      "id":1,
      "name":"Manoj",
      "email":"harimanoj1991@gmail.com",
      "role":"Intern"
    },{
      "id":2,
      "name":"Kumar",
      "email":"manoj1991@gmail.com",
      "role":"Engineer"
    },{
      "id":3,
      "name":"hari",
      "email":"hari1991@gmail.com",
      "role":"Admin"
    },{
      "id":4,
      "name":"prasath",
      "email":"harimanoj@gmail.com",
      "role":"Engineer"
    },{
      "id":5,
      "name":"Kishore",
      "email":"human1991@gmail.com",
      "role":"Intern"
    },{
      "id":6,
      "name":"Miran",
      "email":"harijonam1991@gmail.com",
      "role":"Admin"
    }
  ]

    findAll(role?:'Intern'|'Admin'|'Engineer'){
      if(role){
        const rolesArray= this.users.filter(user => user.role==role);
        if(rolesArray.length===0){
          throw new NotFoundException(`No users with role ${role} found`);
        }
        return rolesArray;
      }
      return this.users
    }

    findOne(id:number){
      const user=this.users.find(user => user.id===id)
      if(!user){
        throw new NotFoundException(`User with id ${id} not found`)
      }
      return user
    }

    create(createUserDto: CreateUserDto){
      const userHighestId=[...this.users].sort((a,b)=>b.id-a.id)
      const newUser={
        id:userHighestId[0].id+1,
        ...createUserDto
      }
      this.users.push(newUser)
      return newUser
    }

    update(id:number, updateUserDto: UpdateUserDto){
      this.users=this.users.map(user=>{
        if(user.id===id){
          return {
            ...user,
            ...updateUserDto
          }
        }
        return user;
      })
      return this.findOne(id)
    }

    delete(id:number){
      const deletedUser=this.findOne(id)
      this.users=this.users.filter(user=>user.id!==id)
      return deletedUser
    }
}
