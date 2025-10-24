import {userRouter} from "./user.routes";

export const routes = (app) => {
    app.use("/user", userRouter);
};
