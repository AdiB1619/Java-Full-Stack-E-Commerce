package com.theranix.ecommerce.controller;

import com.theranix.ecommerce.dto.ApiResponse;
import com.theranix.ecommerce.dto.CartRequest;
import com.theranix.ecommerce.dto.CartResponse;
import com.theranix.ecommerce.service.CartService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/cart")
@RequiredArgsConstructor
@Tag(name = "Shopping Cart", description = "User shopping cart management")
@SecurityRequirement(name = "bearerAuth")
public class CartController {

    private final CartService cartService;

    @GetMapping
    @Operation(summary = "Get the current user's cart")
    public ResponseEntity<ApiResponse<CartResponse>> getCart() {
        return ResponseEntity.ok(ApiResponse.success(cartService.getCart()));
    }

    @PostMapping("/add")
    @Operation(summary = "Add a product to the cart")
    public ResponseEntity<ApiResponse<CartResponse>> addToCart(@Valid @RequestBody CartRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Item added to cart", cartService.addToCart(request)));
    }

    @PutMapping("/update/{id}")
    @Operation(summary = "Update the quantity of a cart item")
    public ResponseEntity<ApiResponse<CartResponse>> updateCartItem(
            @PathVariable Long id,
            @Valid @RequestBody CartRequest request) {
        return ResponseEntity.ok(ApiResponse.success("Cart item updated", cartService.updateCartItem(id, request)));
    }

    @DeleteMapping("/remove/{id}")
    @Operation(summary = "Remove an item from the cart")
    public ResponseEntity<ApiResponse<CartResponse>> removeCartItem(@PathVariable Long id) {
        return ResponseEntity.ok(ApiResponse.success("Item removed from cart", cartService.removeCartItem(id)));
    }
}
