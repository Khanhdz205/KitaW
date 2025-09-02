-- Tạo database
CREATE DATABASE IF NOT EXISTS kitadb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Tạo user và cấp quyền
CREATE USER IF NOT EXISTS 'kitauser'@'%' IDENTIFIED BY 'kitapassword';
GRANT ALL PRIVILEGES ON kitadb.* TO 'kitauser'@'%';
FLUSH PRIVILEGES;

-- Sử dụng database
USE kitadb;

-- Bảng users
CREATE TABLE IF NOT EXISTS users (
                                     id INT PRIMARY KEY AUTO_INCREMENT,
                                     username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100),
    role ENUM('ADMIN', 'CUSTOMER') DEFAULT 'CUSTOMER',
    phone VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    );

-- Bảng categories
CREATE TABLE IF NOT EXISTS categories (
                                          id INT PRIMARY KEY AUTO_INCREMENT,
                                          name VARCHAR(100) NOT NULL,
    description TEXT,
    image_url VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

-- Bảng products
CREATE TABLE IF NOT EXISTS products (
                                        id INT PRIMARY KEY AUTO_INCREMENT,
                                        name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10, 2) NOT NULL,
    image_url VARCHAR(255),
    category_id INT,
    stock_quantity INT DEFAULT 0,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
    );

-- Chèn dữ liệu mẫu
INSERT INTO categories (name, description) VALUES
                                               ('Điện tử', 'Các sản phẩm điện tử công nghệ'),
                                               ('Gia dụng', 'Thiết bị gia đình'),
                                               ('Thời trang', 'Quần áo và phụ kiện');

INSERT INTO products (name, description, price, image_url, category_id) VALUES
                                                                            ('Laptop Dell XPS 13', 'Laptop cao cấp với màn hình InfinityEdge', 29990000, 'https://via.placeholder.com/300', 1),
                                                                            ('Máy lọc không khí Xiaomi', 'Máy lọc không khí thông minh', 3490000, 'https://via.placeholder.com/300', 2),
                                                                            ('Áo thun nam cao cấp', 'Áo thun cotton 100% thoáng mát', 299000, 'https://via.placeholder.com/300', 3);