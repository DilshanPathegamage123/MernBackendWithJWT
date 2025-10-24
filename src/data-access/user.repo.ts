import { User } from "../models/user.model";

export const createUserRepo = (data: any) => {
    return new User(data).save();
};

export const findOneUserRepo = (filters: any) => {
    return User.findOne(filters).exec();
};

export const updateUserRepo = (filters: any, update: any) => {
    return User.findOneAndUpdate(filters, update, { new: true }).exec();
};
