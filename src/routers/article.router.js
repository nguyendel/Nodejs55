import express from "express"
import { articleController } from "../controllers/article.controller.js";
import { responseErr } from "../common/helpers/response.helper.js";
import { BadRequestError } from "../common/helpers/exception.helper.js";

const articleRouter = express.Router();
// CRUD - Create, Read, Update, Delete

// Delete - {{Domain}}article/:articleId - http://localhost:3069/api/articles/articleId
// {{Domain}}article/11 - http://localhost:3069/api/articles/11
articleRouter.delete("/:articleId", articleController.delete);//End - delete - article.controller.js

//Update - {{Domain}}article/:articleId - http://localhost:3069/api/articles/articleId
// {{Domain}}article/11 - http://localhost:3069/api/articles/11
articleRouter.put("/:articleId", articleController.update);//End - update - article.controller.js

// Update - {{Domain}}article - http://localhost:3069/api/articles
// articleRouter.put("/", articleController.update);//End - update - article.controller.js

// Post - {{Domain}}article - http://localhost:3069/api/articles
articleRouter.post("/", articleController.create); //End - create- article.controller.js

// GET - {{Domain}}article - http://localhost:3069/api/articles
articleRouter.get(
    // "/list-articles",
    "/",
    (req, res, next) => {
        console.log("Middleware 1");
        // xử lý logic -> A
        const resultA= "Ket qua A";
        // res.payload = resultA; //gắn kq A vào res.payload để truyền cho middleware sau sử dụng
        next(); //gọi next() để có thể chạy middleware tiếp theo, nếu không gọi next() thì sẽ dừng ở middleware này, không chạy tiếp được các middleware sau
    },
     (req, res, next) => {
        console.log("Middleware 2");
        //throw = return : dung chuong trinh, không chạy tiếp được các middleware sau
        // const error = new Error("Lỗi ở middleware 2");
        next();
    },
     (req, res, next) => {
        console.log("Middleware 3");
        // console.log(req.payload); //undefined vì biến result chỉ tồn tại trong middleware 1, không thể truy cập được ở middleware 3
        next();
    },
    (req, res, next) => {
        console.log("Middleware 4");

        // error handling su dung error co san cuar middleware express
        //tham chieu ben server.js
        // if(true) {
        //     // const error = new Error("Lỗi ở middleware 4");

        //     //ham responseError trả về một đối tượng phản hồi lỗi, sau đó sử dụng res.status() để thiết lập mã trạng thái HTTP và res.json() để gửi phản hồi lỗi dưới dạng JSON cho client
        //     const errorResponse = responseErr(); //gọi hàm responseError để tạo ra một đối tượng phản hồi lỗi, sau đó gán đối tượng này cho biến errorResponse

        //     //res.status().json(data) để trả về phản hồi lỗi cho client, trong đó errorResponse là đối tượng phản hồi lỗi được tạo ra bởi hàm responseError()
        //     res.status(errorResponse.statusCode).json(errorResponse);  
        //     console.log("Middleware 4 - lỗi", errorResponse);
        // }
        // else {
        //     next();
        // }

        // test lỗi thiet lap appError.helper.js
        // throw new BadRequestError("Lỗi ở middleware 4"); //sử dụng throw để ném lỗi, khi ném lỗi thì sẽ dừng ở middleware này, không chạy tiếp được các middleware sau, và lỗi sẽ được bắt bởi middleware xử lý lỗi ở server.js thông qua appErrorHelper, sau đó trả về phản hồi lỗi cho client. Nếu không sử dụng throw mà sử dụng next(error) thì cũng có tác dụng tương tự, nhưng sẽ gọi trực tiếp middleware xử lý lỗi mà không cần phải dừng ở middleware này. Tuy nhiên, sử dụng throw sẽ giúp cho code trở nên rõ ràng hơn, dễ đọc hơn và dễ dàng quản lý lỗi hơn, đặc biệt là khi có nhiều middleware liên tiếp nhau. Nếu sử dụng next(error) thì sẽ phải đảm bảo rằng tất cả các middleware sau đó đều phải kiểm tra xem có lỗi hay không, nếu không sẽ dễ dàng bỏ
        next();
     },
    articleController.findAll);//End - findAll - article.controller.js

// EndPoint
// articleRouter.get("/list-articles", articleController.findAll);

// EndPoint
// articleRouter.get("/list-articles", (request, response, next) => {
//     //response
//     response.send("Hello Article");
// });

// EndPoint
// articleRouter.get("", (request, response, next) => {
//     //response
//     response.send("Hello Article");
// });

export default articleRouter;

//db first
//tạo ra table mới trên db
// npx prisma db pull -> cập nhật models từ db
//npx prisma generate -> cập nhật lại client sau khi đã thay đổi models