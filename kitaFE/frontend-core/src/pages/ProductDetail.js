import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardMedia,
  Button,
  CircularProgress,
  Alert,
  TextField,
  Chip,
} from '@mui/material';
import { productAPI } from '../services/api';
import { mockProductAPI } from '../services/mockApi';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [comment, setComment] = useState('');
  const [comments, setComments] = useState([]);
  const [usingMockData, setUsingMockData] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log(`Fetching product with ID: ${id}`);
        
        // Thử kết nối đến backend thật trước
        try {
          const response = await productAPI.getById(id);
          console.log('Backend response:', response);
          
          if (response.data) {
            setProduct(response.data);
            setLoading(false);
            return;
          }
        } catch (backendError) {
          console.warn('Backend not available, trying mock data:', backendError);
        }
        
        // Nếu backend không khả dụng, sử dụng mock data
        try {
          setUsingMockData(true);
          const mockResponse = await mockProductAPI.getById(id);
          console.log('Mock data response:', mockResponse);
          
          if (mockResponse.data) {
            setProduct(mockResponse.data);
          } else {
            setError('Sản phẩm không tồn tại');
          }
        } catch (mockError) {
          console.error('Mock data error:', mockError);
          setError('Sản phẩm không tồn tại trong hệ thống');
        }
      } catch (error) {
        console.error('Unexpected error:', error);
        setError('Đã xảy ra lỗi không mong muốn khi tải thông tin sản phẩm');
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    } else {
      setError('Không có ID sản phẩm');
      setLoading(false);
    }
  }, [id]);

  const handleAddToCart = () => {
    alert(`Đã thêm ${quantity} ${product.name} vào giỏ hàng`);
  };

  const handleAddComment = () => {
    if (comment.trim()) {
      const newComment = {
        id: Date.now(),
        text: comment,
        user: 'Người dùng',
        date: new Date().toLocaleDateString('vi-VN'),
        time: new Date().toLocaleTimeString('vi-VN')
      };
      
      setComments([newComment, ...comments]);
      setComment('');
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="50vh">
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>Đang tải thông tin sản phẩm...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert 
          severity="error"
          action={
            <Button color="inherit" size="small" onClick={() => navigate('/products')}>
              Quay lại danh sách
            </Button>
          }
        >
          {error}
        </Alert>
      </Container>
    );
  }

  if (!product) {
    return (
      <Container maxWidth="lg" sx={{ mt: 4 }}>
        <Alert severity="warning">Không tìm thấy thông tin sản phẩm</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
      {usingMockData && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Đang sử dụng dữ liệu mẫu. Kết nối đến backend không khả dụng.
        </Alert>
      )}
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              height="400"
              image={product.imageUrl || '/placeholder-image.jpg'}
              alt={product.name}
              sx={{ objectFit: 'cover' }}
            />
          </Card>
        </Grid>
        
        <Grid item xs={12} md={6}>
          <Typography variant="h3" component="h1" gutterBottom>
            {product.name}
          </Typography>
          
          {product.category && (
            <Chip 
              label={product.category.name} 
              color="primary" 
              variant="outlined"
              sx={{ mb: 2 }}
            />
          )}
          
          <Typography variant="h5" color="primary" gutterBottom>
            {new Intl.NumberFormat('vi-VN', {
              style: 'currency',
              currency: 'VND',
            }).format(product.price)}
          </Typography>
          
          <Typography variant="body1" paragraph sx={{ mt: 2 }}>
            {product.description}
          </Typography>
          
          <Box sx={{ mt: 3, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
            <Typography variant="h6" gutterBottom>Mua sản phẩm</Typography>
            
            <Box sx={{ display: 'flex', alignItems: 'center', mt: 2 }}>
              <Typography variant="body1" sx={{ mr: 2 }}>
                Số lượng:
              </Typography>
              
              <TextField
                type="number"
                value={quantity}
                onChange={(e) => {
                  const value = parseInt(e.target.value);
                  if (value > 0) setQuantity(value);
                }}
                inputProps={{ 
                  min: 1, 
                  max: product.stockQuantity 
                }}
                sx={{ width: 80, mr: 2 }}
              />
              
              <Button 
                variant="contained" 
                onClick={handleAddToCart}
                disabled={product.stockQuantity === 0}
              >
                {product.stockQuantity === 0 ? 'Hết hàng' : 'Thêm vào giỏ'}
              </Button>
            </Box>
            
            {product.stockQuantity > 0 && (
              <Typography variant="body2" sx={{ mt: 1, color: 'green' }}>
                Còn {product.stockQuantity} sản phẩm trong kho
              </Typography>
            )}
          </Box>
        </Grid>
        
        {/* Phần bình luận */}
        <Grid item xs={12}>
          <Typography variant="h5" gutterBottom>
            Đánh giá sản phẩm
          </Typography>
          
          <Box mb={3}>
            <TextField
              multiline
              rows={3}
              fullWidth
              placeholder="Chia sẻ cảm nhận của bạn về sản phẩm..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              variant="outlined"
            />
            <Button 
              variant="contained" 
              sx={{ mt: 1 }}
              onClick={handleAddComment}
              disabled={!comment.trim()}
            >
              Gửi đánh giá
            </Button>
          </Box>
          
          <Box>
            {comments.length === 0 ? (
              <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center', py: 4 }}>
                Chưa có đánh giá nào cho sản phẩm này. Hãy là người đầu tiên đánh giá!
              </Typography>
            ) : (
              comments.map((c) => (
                <Box key={c.id} sx={{ mb: 2, p: 2, border: '1px solid', borderColor: 'grey.300', borderRadius: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                    <Typography variant="subtitle2" fontWeight="bold">
                      {c.user}
                    </Typography>
                    <Typography variant="body2" color="textSecondary">
                      {c.date} lúc {c.time}
                    </Typography>
                  </Box>
                  <Typography variant="body1">{c.text}</Typography>
                </Box>
              ))
            )}
          </Box>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductDetail;