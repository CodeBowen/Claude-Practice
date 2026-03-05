import { it, expect, describe, vi, beforeEach } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router';  // just for testing
import { userEvent } from '@testing-library/user-event';
import axios from 'axios';
import { PaymentSummary } from './PaymentSummary';
import { formatMoney } from '../../utils/money';


vi.mock('axios');

describe('PaymentSummary Component', () => {
  let loadCart;
  let paymentSummary;
  let user;

  beforeEach(() => {
    loadCart = vi.fn();
    paymentSummary = {
      "totalItems": 8,
      "productCostCents": 11153,
      "shippingCostCents": 499,
      "totalCostBeforeTaxCents": 11652,
      "taxCents": 1165,
      "totalCostCents": 12817
    };

    user = userEvent.setup();
  });

  it('Should show correct paymenmt amout', async () => {

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
      </MemoryRouter>
    );

    expect(
      screen.getByTestId('payment-summary-product-cost')
    ).toHaveTextContent(formatMoney(paymentSummary.productCostCents));

    expect(
      screen.getByTestId('payment-summary-shipping-cost')
    ).toHaveTextContent(formatMoney(paymentSummary.shippingCostCents));

    expect(
      screen.getByTestId('payment-summary-total-before-tax')
    ).toHaveTextContent(formatMoney(paymentSummary.totalCostBeforeTaxCents));

    expect(
      screen.getByTestId('payment-summary-tax')
    ).toHaveTextContent(formatMoney(paymentSummary.taxCents));

    expect(
      screen.getByTestId('payment-summary-total')
    ).toHaveTextContent(formatMoney(paymentSummary.totalCostCents));
  });

  it('click place order button', async () => {
    function Location() {
      const location = useLocation();

      return (
        <div data-testid="url-path">{location.pathname}</div>
      );
    }

    render(
      <MemoryRouter>
        <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        <Location />
      </MemoryRouter>
    );

    const placeOrderButton = screen.getByTestId('place-order-button');
    await user.click(placeOrderButton);

    expect(axios.post).toHaveBeenCalledWith('/api/orders');
    expect(loadCart).toHaveBeenCalled();
    expect(
      screen.getByTestId('url-path')
    ).toHaveTextContent('/orders');


  });

});
