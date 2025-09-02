import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button
} from '@mui/material';
import { productAPI } from '../services/api';
import ProductCard from '../components/ProductCard';

/*************  ✨ Windsurf Command ⭐  *************/
/**
 * Trang danh sách sản phẩm
 * 
 * Hiển thị danh sách sản phẩm, gồm có các thông tin như tên, miêu tả, giá, và hình ảnh.
 * 
 * Nếu có lỗi xảy ra trong quá trình tải dữ liệu, sẽ hiển thị thông báo lỗi và nút "Thử lại".
 * 
 * @returns {React.ReactElement}
 */
/*******  3d083aa4-3206-41e7-ba01-2bdf6c831229  *******/
const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productAPI.getAll();
      console.log('API Response:', response.data); // Debug
      setProducts(response.data);
      setError(null);
    } catch (error) {
      console.error('Error fetching products:', error);
      setError('Không thể tải danh sách sản phẩm. Vui lòng kiểm tra kết nối backend.');
    } finally {
      setLoading(false);
    }
  };

  const retryFetch = () => {
    fetchProducts();
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert 
          severity="error" 
          action={
            <Button color="inherit" size="small" onClick={retryFetch}>
              Thử lại
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Danh sách sản phẩm
      </Typography>
      
      {products.length === 0 ? (
        <Box textAlign="center" mt={4}>
          <Typography variant="h6" color="textSecondary">
            Chưa có sản phẩm nào
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {products.map((product) => (
            <Grid item key={product.id} xs={12} sm={6} md={4}>
              <ProductCard product={product} />
            </Grid>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default ProductList;