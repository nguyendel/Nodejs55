import { responseErr } from "./response.helper.js";

// // Định nghĩa middleware xử lý lỗi
// export const appError = (err, req, res, next) => {
//     const errResponse = responseErr(); //gọi hàm responseError để tạo ra một đối tượng phản hồi lỗi, sau đó gán đối tượng này cho biến errResponse

//     console.error( 'middleware xử lý lỗi', errResponse);
//     res.status(errResponse.statusCode).json(errResponse);
// }//End appErrorHelper - server.js

// Định nghĩa middleware xử lý lỗi
export const appError = (err, req, res, next) => {
    const statusCode = err?.statusCode ?? err?.status ?? 500;
    const errResponse = responseErr(err?.message, statusCode, err?.stack); //gọi hàm responseError để tạo ra một đối tượng phản hồi lỗi, sau đó gán đối tượng này cho biến errResponse

    console.log( 'middleware xử lý lỗi', errResponse);
    console.log("app error helper - err",
        {
            message: err?.message,
            statusCode: statusCode,
            stack: err?.stack
        }
    );
    
    res.status(errResponse.statusCode).json(errResponse);
}//End appErrorHelper - server.js