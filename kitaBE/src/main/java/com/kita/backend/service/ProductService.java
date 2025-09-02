package com.kita.backend.service;

import com.kita.backend.exception.ResourceNotFoundException;
import com.kita.backend.model.entity.Product;
import com.kita.backend.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public abstract class ProductService {

    @Autowired
    private ProductRepository productRepository;

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public Optional<Product> getProductById(Long id) {
        return productRepository.findById(id);
    }

    public Product saveProduct(Product product) {
        return productRepository.save(product);
    }

    public abstract List<Product> getProductsByCategoryId(Long categoryId);

    public abstract List<Product> getActiveProducts();

    public abstract List<Product> searchProducts(String name);

    public abstract Product createProduct(Product product);

    public abstract Product updateProduct(Long id, Product productDetails) throws ResourceNotFoundException;

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    public abstract Product updateStockQuantity(Long id, Integer quantity) throws ResourceNotFoundException;
}