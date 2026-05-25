import sequelize from "../common/sequelize/connect.sequelize.js";
import Article from "../models/article.model.js";

import {prisma} from "../common/prisma/connect.prisma.js"
import { BadRequestError } from "../common/helpers/exception.helper.js"

prisma.$connect

export const articleService = {
    //Prisma - 

    async delete(req) {
        const { articleId } = req.params;

        //Delete thật trong DB - không sử dụng để bảo toàn dữ liệu
        // await prisma.articles.delete({
        //     where: {
        //         id: Number(articleId),
        //     }
        // });

        //Delete mềm - chỉ đánh dấu là đã xóa mà không xóa thật trong DB để bảo toàn dữ liệu
        await prisma.articles.update({
            where: {
                id: Number(articleId),
            },
            data: {
                isDeleted: true,
                deletedAt: new Date(),//thời gian xóa, sau này có thể sử dụng để lọc ra các bài viết đã xóa hay chưa xóa
                deletedBy: 1, //id người dùng đã xóa, tạm thời để 1, sau này sẽ lấy id người dùng từ token  
            }
        });
        return true;
    },//End delete - article.controller.js
    async update(req) {
        const { articleId } = req.params;
        console.log(articleId); //articleId sẽ là string, nên cần chuyển sang number để so sánh với id trong database có kiểu dữ liệu là integer

        const body = req.body;
        console.log(body);

        await prisma.articles.update({
            where: { 
                id: Number(articleId),
            },
            data: {
                title: body.title,
                content: body.content,
                // userId: Number(body.userId),
            }
        });
        return true;
    },//End update - article.controller.js
    async create(req) {
        const body = req.body;

        const res = await prisma.articles.create({
            data: {
                title: body.title,
                content: body.content,
                userId: body.userId,
            }
        });
    
        return res;
    },//End create - article.controller.js
    //phan trang can req- query: page, pageSize
    async findAll(req) {
        // PageSize=4 (giới hạn 4 article trên 1 trang), page=1 (trang đầu tiên), offset = (page - 1)*pageSize
        // page1 limit 4 offset 0 -> (1-1)*4 = 0, 
        // page2 limit 4 offset 4 -> (2-1)*4 = 4, 
        // page3 limit 4 offset 8 -> (3-1)*4 = 8

        // Xử lý phân trang - index = (page - 1)*pagesize
        let {page, pageSize} = req.query; //lấy page và pageSize từ query của request
        console.log(page, pageSize);

        const PAGE_DEFAULT = 1;
        const PAGE_SIZE_DEFAULT = 3;//binh thuong la 10, nhưng để test phân trang thì để 3 cho dễ test
        // chuyển page và pageSize từ string sang number, nếu không có giá trị thì mặc định page = 1, pageSize = 10
        page = Number(page) || PAGE_DEFAULT;
        pageSize = Number(pageSize) || PAGE_SIZE_DEFAULT;
        // xử lý trường hợp số âm
        if(page < 1) page = PAGE_DEFAULT;
        if(pageSize < 1) pageSize = PAGE_SIZE_DEFAULT;//binh thuong la 10, nhưng để test phân trang thì để 3 cho dễ test

        // const query = req.query;
        // console.log("query", query);

        const index = (page-1)*pageSize;
        // thêm điều kiện lọc dữ liệu: chỉ lấy những bài viết chưa bị xóa mềm (isDeleted: false)
        const res = await prisma.articles.findMany({
            where : {
                isDeleted: false,
            },
            skip: index,//tương đương offset trong SQL, bỏ qua index bài viết đầu tiên
            take: pageSize,//tương đương limit trong SQL, lấy pageSize bài viết tiếp theo sau khi đã bỏ qua index bài viết đầu tiên
        });

        //prisma chỏ đến bảng model articles -> findMany ~ select *
        // const res = await prisma.articles.findMany();

        const totalItems = await prisma.articles.count({
            where: {
                isDeleted: false,
            }
        }); //đếm tổng số bài viết trong database, bao gồm cả những bài viết đã bị xóa mềm
        const totalPages = Math.ceil(totalItems/pageSize); //tính tổng số trang, làm tròn lên để đảm bảo đủ trang cho tất cả bài viết   

        // console.log(res);
        // return res;
       return {
        items: res,
        totalItems: totalItems,
        totalPages: totalPages,
        currentPage: page,
        pageSize: pageSize,
       };
    },//End findAll

    //================ 
    //Sequelize - function findAll
    // async findAll() {
    //     const res = await Article.findAll();
    //     console.log(res);
    //     return res;
    // }

    // ================
    // findAll() {
    //     return "Article list page";
    // }
};

//Service: xử lý logic nghiệp vụ, tương tác với DB
// sau đó trả Kq vê cho controllẻ
    