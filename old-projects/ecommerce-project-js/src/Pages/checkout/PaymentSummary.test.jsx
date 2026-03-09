import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter,  useLocation } from 'react-router';
import userEvent from '@testing-library/user-event'
import axios from 'axios';
import { PaymentSummary } from './PaymentSummary';


vi.mock('axios');
describe('PaymentSummary component', () => {
    let paymentSummary;
    let loadCart;
    let user;

    beforeEach(() => {
        paymentSummary = {
            "totalItems": 7,
            "productCostCents": 9444,
            "shippingCostCents": 499,
            "totalCostBeforeTaxCents": 9943,
            "taxCents": 994,
            "totalCostCents": 10937
    }
            loadCart = vi.fn();
            user = userEvent.setup();
    })

    it('displays correct details', async () => {
        render(
            <MemoryRouter>
                <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
            </MemoryRouter>     
        );
         expect(
            screen.getByText('Items (7):')
            ).toBeInTheDocument();
        
        expect(
            screen.getByTestId('payment-summary-product-cost')
        ).toHaveTextContent('$94.44');

        expect(
            screen.getByTestId('payment-summary-shipping-cost')
        ).toHaveTextContent('$4.99');

        expect(
            screen.getByTestId('payment-summary-total-before-tax')
        ).toHaveTextContent('$99.43');

        expect(
            screen.getByTestId('payment-summary-tax')
        ).toHaveTextContent('$9.94');

        expect(
            screen.getByTestId('payment-summary-total')
        ).toHaveTextContent('$109.37');
        

    });

    it('places an order', async () => {
    function Location() {
      const location = useLocation();
      return <div data-testid="url-path">{location.pathname}</div>;
    }

    render(
      <MemoryRouter>
        <PaymentSummary
          paymentSummary={paymentSummary}
          loadCart={loadCart}
        />
        <Location />
      </MemoryRouter>
    );
    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();
    expect(screen.getByTestId('url-path')).toHaveTextContent('/orders');
  });
});