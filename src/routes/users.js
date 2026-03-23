import { Router } from 'express';
import * as userService from '../services/usersServices.js';

const userRouter = Router();


userRouter.get('/', userService.getAllUsers);


userRouter.get('/email/:email', userService.getUserByEmail);


userRouter.get('/nombre/:nombre', userService.getUserByName);


userRouter.post('/', userService.createUser);


userRouter.put('/:id', userService.updateUser);


userRouter.delete('/:id', userService.deleteUser);

export default userRouter;