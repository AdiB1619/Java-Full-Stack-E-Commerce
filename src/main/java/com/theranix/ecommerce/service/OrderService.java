package com.theranix.ecommerce.service;

import com.theranix.ecommerce.dto.OrderItemResponse;
import com.theranix.ecommerce.dto.OrderRequest;
import com.theranix.ecommerce.dto.OrderResponse;
import com.theranix.ecommerce.entity.*;
import com.theranix.ecommerce.exception.BadRequestException;
import com.theranix.ecommerce.exception.ResourceNotFoundException;
import com.theranix.ecommerce.repository.CartItemRepository;
import com.theranix.ecommerce.repository.OrderRepository;
import com.theranix.ecommerce.repository.ProductRepository;
import com.theranix.ecommerce.repository.UserRepository;
import com.theranix.ecommerce.security.UserDetailsImpl;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.*;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final UserRepository userRepository;
    private final ProductRepository productRepository;
    private final CartItemRepository cartItemRepository;

    @Transactional
    public OrderResponse checkout(OrderRequest request) {
        User user = getCurrentUser();

        // 1. Fetch user cart items
        List<CartItem> cartItems = cartItemRepository.findByUserId(user.getId());
        if (cartItems.isEmpty()) {
            throw new BadRequestException("Your cart is empty");
        }

        List<OrderItem> orderItems = new ArrayList<>();
        BigDecimal totalAmount = BigDecimal.ZERO;

        // 2. Validate stock & 4. Create order items & 5. Reduce product stock
        for (CartItem cartItem : cartItems) {
            Product product = cartItem.getProduct();
            
            if (!product.isActive()) {
                throw new BadRequestException("Product is no longer available: " + product.getName());
            }
            if (product.getStockQuantity() < cartItem.getQuantity()) {
                throw new BadRequestException("Insufficient stock for product: " + product.getName() +
                        ". Available: " + product.getStockQuantity());
            }

            // Reduce product stock
            product.setStockQuantity(product.getStockQuantity() - cartItem.getQuantity());
            productRepository.save(product);

            BigDecimal subtotal = product.getPrice().multiply(BigDecimal.valueOf(cartItem.getQuantity()));
            totalAmount = totalAmount.add(subtotal);

            // Create order item
            orderItems.add(OrderItem.builder()
                    .product(product)
                    .quantity(cartItem.getQuantity())
                    .priceSnapshot(product.getPrice())
                    .build());
        }

        // 3. Create order
        Order order = Order.builder()
                .user(user)
                .totalAmount(totalAmount)
                .status(Order.Status.PLACED)
                .shippingAddress(request.getShippingAddress())
                .build();

        // Link items to order
        orderItems.forEach(item -> item.setOrder(order));
        order.setOrderItems(orderItems);

        Order savedOrder = orderRepository.save(order);

        // 6. Delete cart items
        cartItemRepository.deleteByUserId(user.getId());

        log.info("Checkout successful: order id={} for user={}", savedOrder.getId(), user.getName());
        
        // 7. Return order response
        return toResponse(savedOrder);
    }

    @Transactional(readOnly = true)
    public Page<OrderResponse> getMyOrders(int page, int size) {
        User user = getCurrentUser();
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return orderRepository.findByUserId(user.getId(), pageable).map(this::toResponse);
    }

    @Transactional(readOnly = true)
    public OrderResponse getOrderById(Long orderId) {
        User user = getCurrentUser();
        Order order = orderRepository.findByIdAndUserId(orderId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));
        return toResponse(order);
    }

    @Transactional
    public OrderResponse cancelOrder(Long orderId) {
        User user = getCurrentUser();
        Order order = orderRepository.findByIdAndUserId(orderId, user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));

        if (order.getStatus() != Order.Status.PLACED) {
            throw new BadRequestException("Only PLACED orders can be cancelled. Current status: " + order.getStatus());
        }

        // Restore stock
        order.getOrderItems().forEach(item -> {
            Product product = item.getProduct();
            product.setStockQuantity(product.getStockQuantity() + item.getQuantity());
            productRepository.save(product);
        });

        order.setStatus(Order.Status.CANCELLED);
        log.info("Order cancelled: id={}", orderId);
        return toResponse(orderRepository.save(order));
    }

    // ── Admin ────────────────────────────────────────────────────────────────────

    @Transactional(readOnly = true)
    public Page<OrderResponse> getAllOrders(int page, int size) {
        Pageable pageable = PageRequest.of(page, size, Sort.by("id").descending());
        return orderRepository.findAll(pageable).map(this::toResponse);
    }

    @Transactional
    public OrderResponse updateOrderStatus(Long orderId, String status) {
        Order order = orderRepository.findById(orderId)
                .orElseThrow(() -> new ResourceNotFoundException("Order", "id", orderId));
        try {
            order.setStatus(Order.Status.valueOf(status.toUpperCase()));
        } catch (IllegalArgumentException e) {
            throw new BadRequestException("Invalid order status: " + status);
        }
        log.info("Order status updated: id={}, status={}", orderId, status);
        return toResponse(orderRepository.save(order));
    }

    // ── Helpers ─────────────────────────────────────────────────────────────────

    private User getCurrentUser() {
        UserDetailsImpl principal = (UserDetailsImpl) SecurityContextHolder
                .getContext().getAuthentication().getPrincipal();
        return userRepository.findById(principal.getId())
                .orElseThrow(() -> new ResourceNotFoundException("User", "id", principal.getId()));
    }

    private OrderResponse toResponse(Order o) {
        List<OrderItemResponse> itemResponses = o.getOrderItems().stream()
                .map(item -> OrderItemResponse.builder()
                        .id(item.getId())
                        .productId(item.getProduct().getId())
                        .productName(item.getProduct().getName())
                        .quantity(item.getQuantity())
                        .priceSnapshot(item.getPriceSnapshot())
                        .build())
                .collect(Collectors.toList());

        return OrderResponse.builder()
                .id(o.getId())
                .userId(o.getUser().getId())
                .userName(o.getUser().getName())
                .orderItems(itemResponses)
                .totalAmount(o.getTotalAmount())
                .status(o.getStatus())
                .shippingAddress(o.getShippingAddress())
                .build();
    }
}
