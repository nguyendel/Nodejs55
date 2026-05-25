import { responseSuccess } from "../common/helpers/response.helper.js";
import { articleService } from "../services/article.service.js";

// controller điều hướng đến Service (articel service)

// Controller: sử dụng để gọi các service tương ứng,
// sau đó trả vê response cho client

export const articleController = {
    // Delete - article.router.js
    async delete(req, res, next) {
        const article = await articleService.delete(req);//gọi service - article.service.js
        const response = responseSuccess(article, "Xóa Article thành công");
        res.json(response);//tra về cho client dưới dạng json, trong đó response là đối tượng phản hồi thành công được tạo ra bởi hàm responseSuccess()
    },//End delete

    // Update - article.router.js
    async update(req, res, next) {
        const article = await articleService.update(req);//gọi service - article.service.js
        const response = responseSuccess(article, "Cập nhật Article thành công");
        res.json(response);
    },//End update

    // Post - create - article.router.js
    async create(req, res, next) {
        const articles = await articleService.create(req);//gọi service - article.service.js
        const response = responseSuccess(articles, "Tạo Articles thành công");
        res.json(response);
    }, //End create
    
    // GET - findAll - article.router.js
    async findAll(req, res, next) {
        // phân trang cần req trong findAll(req) để lấy query page, pageSize
        const articles = await articleService.findAll(req);//gọi service - article.service.js
        // const articles = await articleService.findAll();//gọi service - article.service.js

        const response = responseSuccess(articles, "Lấy danh sách Articles thành công");
        res.json(response);

        // res.json({
        //     status: "success",
        //     statusCode: 200,
        //     message: "Lấy danh sách Articles thành công",
        //     data: articles
        // }); 
    }, //End findAll
};

//=========================== Chưa có status:"success", statusCode:200, message:"Thanh công", data
// export const articleController = {
//     async findAll(request, response, next) {
//         const articles = await articleService.findAll();//gọi service
//         response.json(articles); //trả vê cho client dứoi dạng json
//     },
// };

//=========================================

// export const articleController = {
//     // findAll(request, response, next) {
//     //     const articles = articleService.findAll();//gọi service
//     //     response.json(articles); //trả vê cho client dứoi dạng json
//     // },
// }

//=============================================

// export const articleController = {
//     // findAll(request, response, next) {
//     //     response.json("Hello Article Nodejs55 page");
//     // },
// }