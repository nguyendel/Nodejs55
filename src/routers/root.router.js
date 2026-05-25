import express from "express"
import articleRouter from "./article.router.js";

const rootRouter = express.Router();

//Module: article
rootRouter.use("/article", articleRouter);

//EndPoint
// rootRouter.use((request, response, next) => {
//     //response
//     response.send("Hello Nodejs55");
// });

export default rootRouter;