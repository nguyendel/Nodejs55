import {Sequelize} from 'sequelize'

// const sequelize = new Sequelize('postgres://user:pass@example.com:5432/dbname') // Example for postgres
const sequelize = new Sequelize('mysql://root:12345@localhost:3306/nodejs55') // Example for postgres

// database: postgres, mysql, oracle, sql Server...
// user: tên đăng nhập vào database (root)
//pass: mật khẩu đăng nhập vào database (12345)
//example.com - host: địa chỉ máy chủ của database (localhost | ip tới database)
// port: cổng kết nối đến database (3306 | 3307 | ...)
// dbname: tên database

// Testing the connection
try {
  await sequelize.authenticate();
  console.log('[SEQUELIZE] Connection has been established successfully.');
} catch (error) {
  console.error('[SEQUELIZE] Unable to connect to the database:', error);
}

export default sequelize;
// export sequelize sang model