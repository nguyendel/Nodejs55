//========== Định nghĩa cứng ======
// export const responseSuccess = () => {
//     return {
//         status: "success",
//         statusCode: 200,
//         message: "Lấy danh sách Articles thành công",
//         data: articles
//     }
// }

import { statusCodes } from "./status-code.helper.js"

// Định nghĩa hàm responseSuccess để trả về một đối tượng phản hồi thành công
export const responseSuccess = (data, message="OK", statusCode=200) => {
    return {
        status: "success",
        statusCode: statusCode,
        message: message,
        data: data
    }
}//End responseSuccess - article.controller.js

// Định nghĩa hàm responseError để trả về một đối tượng phản hồi lỗi
// export const responseErr = () => {
//     return {
//     status: "error",
//     statusCode: 500,
//     message: "Lỗi server",
//     }
// }//End responseError - article.router.js

// // Định nghĩa hàm responseError để trả về một đối tượng phản hồi lỗi
// export const responseErr = (message, statusCode, stack) => {
//     return {
//     status: "error",
//     statusCode: statusCode,
//     message: message,
//     // stack: nơi hiển thị chi tiết lỗi, 
//     // bao gồm các đường dẫn đến lỗi, 
//     // không có trong môi trường product,
//     // chỉ hiển thị khi môi trường là development
//     stack: stack
//     }
// }//End responseError - article.router.js

// Định nghĩa hàm responseError để trả về một đối tượng phản hồi lỗi
export const responseErr = (
    message = "International server error", 
    statusCode = statusCodes.INTERNAL_SERVER_ERROR, 
    stack) => {
    return {
        status: "error",
        statusCode: statusCode,
        message: message,
        stack: stack
    }
}//End responseError - article.router.js
