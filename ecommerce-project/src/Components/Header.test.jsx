import { it, expect, describe, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Header } from './Header';

describe('Header component', () => {
    let cart;
    beforeEach( ()=> {
        cart = [{
            "id": 1,
            "productId": "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
            "quantity": 5,
            "deliveryOptionId": "1",
            "createdAt": "2026-02-19T16:46:42.935Z",
            "updatedAt": "2026-02-19T18:29:19.512Z"
            },
            {
            "id": 2,
            "productId": "15b6fc6f-327a-4ec4-896f-486349e85a3d",
            "quantity": 1,
            "deliveryOptionId": "2",
            "createdAt": "2026-02-19T16:46:42.936Z",
            "updatedAt": "2026-02-19T16:46:42.936Z"
            }]
    });

    it('displays the header correctly',() => {
        render(
            <MemoryRouter>
                <Header cart={cart} />
            </MemoryRouter>     
                );

        const logo = screen.getByTestId('header-logo');
        expect(logo).toHaveAttribute('src', '/src/assets/images/logo-white.png');

        const mobileLogo = screen.getByTestId('header-mobile-logo');
        expect(mobileLogo).toHaveAttribute('src', '/src/assets/images/mobile-logo-white.png');

        expect(screen.getByTestId('header-search-bar')).toBeInTheDocument();
        expect(screen.getByTestId('header-search-button')).toBeInTheDocument();

        const cartLink = screen.getByTestId('header-cart-link');
        expect(cartLink).toHaveTextContent('Cart');
        expect(cartLink).toHaveTextContent('6');
        expect(cartLink).toHaveAttribute('href', '/checkout');

        const orderLink = screen.getByTestId('header-orders-link');
        expect(orderLink).toHaveTextContent('Orders');
        expect(orderLink).toHaveAttribute('href', '/orders');
    });
});