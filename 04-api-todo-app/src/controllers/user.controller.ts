import { Request, response } from "express";
import * as userService from "../services/user.service";

export const getUsers = async(_: Request, res = response) => {
    const users = await userService.getAllUsers();
    res.json(users);
}

export const getUser = async (req: Request, res = response) => {
    const { id } = req.params;
    const user = await userService.getUserById(Number(id));
    res.json(user);
}

export const createUser = async (req: Request, res = response) => {
    const { name, email } = req.body;
    if (!name || !email) 
        return res.status(400).json({message: "Name and email are required"});
    const user = await userService.createUser({name, email});
    res.status(201).json(user);
}

export const updateUser = async (req: Request, res = response) => {
    const id = Number(req.params.id);
    const user = await userService.updateUser(id, req.body);
    res.json(user);
}

export const deleteUser = async (req: Request, res = response) => {
    const id = Number(req.params.id);
    await userService.deleteUser(id);
    res.status(204).send();
}

