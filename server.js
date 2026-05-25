import express from "express"
import { get } from "node:http"
import rootRouter from "./src/routers/root.router.js"
import { appError } from "./src/common/helpers/appErorr.helper.js"
import cors from "cors"

const app = express()
// console.log("Log app is" , app);

app.use(express.json()); //middleware để parse body của request có định dạng json

// ========== Middleware - Thong so ben frontend ==========
// app.use((req, res, next) => {
//     console.log(req.headers);//log ra header của request để kiểm tra xem có nhận được token hay không

//     // thông số lấy ở bên frontend
//     res.setHeader("access-control-allow-methods", "GET, POST, PUT, DELETE");//cho phép các phương thức nào được phép truy cập vào server
//     res.setHeader("access-control-allow-headers", "content-type");//cho phép các header nào được phép truy cập vào server
//     res.setHeader("access-control-allow-origin", "http://localhost:3000/");//cho phép các domain nào được phép truy cập vào server

//     next(); //cho phép tiếp tục thực hiện các middleware tiếp theo, nếu không có next() thì sẽ dừng lại ở middleware này và không thực hiện các middleware tiếp theo
// });

// Thiết lập truy cập domain bằng CORS
// app.use(cors({origin: "*"})); //cho phép tất cả các domain được phép truy cập vào server
app.use(cors({ origin: ["http://localhost:3000", "https://google.com"] })); //cho phép các domain nào được phép truy cập vào server, bỏ dấu / ở cuối để tránh lỗi CORS khi frontend gửi request đến server
// ========== Định Nghĩa API ==========
//root
app.use("/api", rootRouter);

// catch invalid JSON parse errors from express.json()
app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        console.error("Invalid JSON body", err.message);
        return res.status(400).json({
            status: "error",
            statusCode: 400,
            message: "Invalid JSON body",
            stack: err.message,
        });
    }
    next(err);
});

// error by middleware -> tham chieu ben appError.helper.js 
app.use(appError);



// app.get("api_path", callBack_function)
// callBack_function:
// request: dữ liệu nhận tư ngươi dung
// response: dữ liệu tư server trả ra
// next: middlewear

//EndPoint
// app.get("", (request, response, next) => {
//     //response: trả dữ liệu ra ngoai: http://localhost:3069/
//     response.send("Hello Nodejs55"); 
// })
// app.get("/login", (request, response, next) => {
//     //response: trả dữ liệu ra ngoai: http://localhost:3069/
//     response.send("Login Nodejs55"); 
// })

// listen lắng nghe chạy port nao: http://localhost:3069/
const PORT = 3069
app.listen(PORT, () => {
    // sau khi server chạy tiếp tục thực hiện các logic bên trong function
    console.log(`server online at port ${PORT}`)
})

// app.listen("3069", () => {
//     // sau khi server chạy tiếp tục thực hiện các logic bên trong function
//     console.log(`server online at port 3069`)
// })

// -------------- ---------------

//js version cũ la commonjs
// const express = require("express")

//js version mới: es module , es6, 

// -------------- 1 -----------------
// console.log("hello Nodejs55");

//express < 5: controller bắt buộc bọc try-catch để xử lý lỗi,
// nếu không sẽ bị treo server khi có lỗi xảy ra
//express 5: controller có thể viết async-await mà không cần bọc try-catch
// 

// prisma: 
// npx prisma db push -> đẩy cấu trúc DB lên server
// npx prisma db pull -> kéo cấu trúc DB về local


