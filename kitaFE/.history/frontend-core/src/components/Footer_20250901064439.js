import React from 'react';
import { Box, Container, Grid, Typography, Link, IconButton } from '@mui/material';
import { Facebook, Phone, Email } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: (theme) =>
          theme.palette.mode === 'light' ? theme.palette.grey[200] : theme.palette.grey[800],
        p: 3,
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={3}>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Công Ty Kita
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Kết nối sản xuất và phân phối – mở rộng giá trị cho thương hiệu và đối tác
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Liên hệ
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Địa chỉ: Số 1, Đường ABC, Quận XYZ, TP. Hồ Chí Minh
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Email: contact@kitacompany.com
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Điện thoại: 0123 456 789
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="h6" color="text.primary" gutterBottom>
              Kết nối với chúng tôi
            </Typography>
            <Box>
              <IconButton href="https://facebook.com" target="_blank">
                <Facebook />
              </IconButton>
              <IconButton href="tel:0123456789">
                <Phone />
              </IconButton>
              <IconButton href="mailto:contact@kitacompany.com">
                <Email />
              </IconButton>
            </Box>
          </Grid>
        </Grid>
        <Box mt={3}>
          <Typography variant="body2" color="text.secondary" align="center">
            © {new Date().getFullYear()} Công Ty Kita. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;