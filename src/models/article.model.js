import { DataTypes, Sequelize } from "sequelize";
import sequelize from "../common/sequelize/connect.sequelize.js";
// import sequelize từ connect.sequelize.js để tạo model từ DB

const Article = sequelize.define(
    // Article: tên model sẽ sử dụng cục bộ trong Sequelize, không phải tên bảng trong DB
    "Article",
    {
        // định nghĩa các trường của bảng Article
        id: {
            //định nghĩa các thông tin trong cột ID
            type: DataTypes.INTEGER,
            allowNull: false,
            autoIncrement: true,
            primaryKey: true,
        },
        title: {
            type: DataTypes.STRING,
        },
        content: {
            type: DataTypes.TEXT,
        },
        imageUrl: {
            type: DataTypes.STRING
        },
        views: {
            type: DataTypes.INTEGER,
            allowNull: false,
            defaultValue: 0,
        },
        userId: {
            type: DataTypes.INTEGER,
            allowNull: false,
            references: {
                model: "Users", //yêu cầu đúng chính xác thông tin trong DB
                key: "id"
            }
        },
        deletedBy: {
            type: DataTypes.INTEGER,
            defaultValue: 0,
        },
        isDeleted: {
            type: DataTypes.BOOLEAN, //tiny(1): chỉ chứa 2 giá trị 0, 1
            defaultValue: 0, //0: false, 1: true
        },
        deletedAt: {
            type: "TIMESTAMP",
            defaultValue: null,
            allowNull: true
        },
        createdAt: {
            type: "TIMESTAMP",
            allowNull: false,
            defaultValue: Sequelize.literal("CURRENT_TIMESTAMP"), //giá trị mặc định sẽ là thời gian hiện tại khi bản ghi được tạo ra trong DB
        },
        updatedAt: {
            type: "TIMESTAMP",
            allowNull: false,
            defaultValue: Sequelize.literal("CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP")

        }
    },
    {
        // tên bảng trong DB, nếu không có trường này, Sequelize sẽ tự động chuyển tên model thành tên thường và thêm "s" vào cuối để làm tên bảng.(Ví dụ: Articles -> articles)
        tableName: "Articles",
        timestamps: false, //tắt tính năng tự động thêm 2 cột createdAt, updatedAt vào trong DB
    }
);
// Code first: 
/* đồng bộ model Article với bảng Articles trong DB,
nếu bảng tạo ở đây chưa tồn tại sẽ được tạo mới,
nếu đã tôn tại thì không làm gi cả
 */
await Article.sync(); //đồng bộ model Article với bảng Article trong DB

export default Article;