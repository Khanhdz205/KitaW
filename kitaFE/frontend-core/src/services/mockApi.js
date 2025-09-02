// Dữ liệu sản phẩm mẫu
const mockProducts = [
  {
    id: 1,
    name: "Laptop Dell XPS 13",
    description: "Laptop cao cấp với màn hình InfinityEdge",
    price: 29990000,
    imageUrl: "https://via.placeholder.com/300",
    category: { id: 1, name: "Điện tử" },
    stockQuantity: 10,
    isActive: true
  },
  {
    id: 2,
    name: "Máy lọc không khí Xiaomi",
    description: "Máy lọc không khí thông minh",
    price: 3490000,
    imageUrl: "https://via.placeholder.com/300",
    category: { id: 2, name: "Gia dụng" },
    stockQuantity: 15,
    isActive: true
  },
  {
    id: 3,
    name: "Áo thun nam cao cấp",
    description: "Áo thun cotton 100% thoáng mát",
    price: 299000,
    imageUrl: "https://via.placeholder.com/300",
    category: { id: 3, name: "Thời trang" },
    stockQuantity: 20,
    isActive: true
  }
];

// Giả lập delay của API
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export const mockProductAPI = {
  getAll: async () => {
    await delay(500);
    return { data: mockProducts };
  },
  
  getById: async (id) => {
    await delay(300);
    const productId = parseInt(id);
    const product = mockProducts.find(p => p.id === productId);
    
    if (product) {
      return { data: product };
    } else {
      throw { 
        response: { 
          status: 404,
          data: { message: "Product not found" }
        }
      };
    }
  },
  
  create: async (product) => {
    await delay(500);
    const newProduct = { ...product, id: Date.now() };
    mockProducts.push(newProduct);
    return { data: newProduct };
  },
  
  update: async (id, product) => {
    await delay(500);
    const productId = parseInt(id);
    const index = mockProducts.findIndex(p => p.id === productId);
    
    if (index !== -1) {
      mockProducts[index] = { ...product, id: productId };
      return { data: mockProducts[index] };
    } else {
      throw { 
        response: { 
          status: 404,
          data: { message: "Product not found" }
        }
      };
    }
  },
  
  delete: async (id) => {
    await delay(500);
    const productId = parseInt(id);
    const index = mockProducts.findIndex(p => p.id === productId);
    
    if (index !== -1) {
      mockProducts.splice(index, 1);
      return { data: {} };
    } else {
      throw { 
        response: { 
          status: 404,
          data: { message: "Product not found" }
        }
      };
    }
  }
};