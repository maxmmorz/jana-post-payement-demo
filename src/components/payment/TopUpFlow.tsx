import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { AmountSelection } from "./AmountSelection";
import { PaymentAccordion } from "./PaymentAccordion";
import type { PaymentMethod } from "./types";

type Step = "amount" | "payment";

interface TopUpFlowProps {
  onComplete?: (method: PaymentMethod, amount: number, data?: unknown) => void;
}

export function TopUpFlow({ onComplete }: TopUpFlowProps) {
  const [step, setStep] = useState<Step>("amount");
  const [selectedAmount, setSelectedAmount] = useState(0);
  const [convertedAmount, setConvertedAmount] = useState(0);

  const handleAmountContinue = (amount: number, converted: number) => {
    setSelectedAmount(amount);
    setConvertedAmount(converted);
    setStep("payment");
  };

  const handleBack = () => {
    setStep("amount");
  };

  const handlePaymentSubmit = (method: PaymentMethod, data?: unknown) => {
    console.log("Payment completed:", { method, amount: selectedAmount, data });
    onComplete?.(method, selectedAmount, data);
  };

  const formatKZT = (value: number) => {
    return new Intl.NumberFormat("kk-KZ", {
      style: "currency",
      currency: "KZT",
      minimumFractionDigits: 0,
    }).format(value);
  };

  if (step === "amount") {
    return <AmountSelection onContinue={handleAmountContinue} />;
  }

  return (
    <div className="flex h-full flex-col bg-gray-50" style={{ fontFamily: "var(--font-manrope)" }}>
      {/* Custom Header with Back Button */}
      <div className="flex items-center gap-3 px-3 pb-2 pt-8">
        <button
          onClick={handleBack}
          className="flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-sm transition-all hover:bg-gray-100 active:scale-95"
        >
          <ArrowLeft className="h-4 w-4 text-gray-600" />
        </button>
        <div className="flex-1">
          <h1 className="text-lg font-semibold text-gray-900">Оплата</h1>
          <p className="text-xs text-gray-500">Пополнение на {formatKZT(selectedAmount)}</p>
        </div>
        {/* Step Indicator */}
        <div className="flex items-center gap-1">
          <div className="h-1.5 w-4 rounded-full bg-green-600" />
          <div className="h-1.5 w-4 rounded-full bg-green-600" />
        </div>
      </div>

      {/* Payment Form Content */}
      <div className="flex-1 overflow-hidden px-3 pb-6">
        <PaymentFormContent
          amount={selectedAmount}
          convertedAmount={convertedAmount}
          onSubmit={handlePaymentSubmit}
        />
      </div>
    </div>
  );
}

// Inline payment form content without the header
interface PaymentFormContentProps {
  amount: number;
  convertedAmount: number;
  onSubmit: (method: PaymentMethod, data?: unknown) => void;
}

function PaymentFormContent({ amount, convertedAmount, onSubmit }: PaymentFormContentProps) {
  const formatKZT = (value: number) => {
    return new Intl.NumberFormat("kk-KZ", {
      style: "currency",
      currency: "KZT",
      minimumFractionDigits: 0,
    }).format(value);
  };

  const formatUSD = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
    }).format(value);
  };

  const savedCards = [
    {
      id: "1",
      last4: "4242",
      brand: "visa" as const,
      expiry: "12/25",
    },
  ];

  return (
    <div className="flex h-full flex-col">
      {/* Order Summary */}
      <div className="mb-4 rounded-2xl bg-white px-3 py-4 shadow-sm">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-sm font-medium text-gray-400">Сумма пополнения</span>
        </div>

        <div className="flex items-center justify-between">
          <span className="text-gray-600">Пополнение баланса</span>
          <span className="font-medium text-gray-900">{formatKZT(amount)}</span>
        </div>

        <div className="mt-1 flex items-center justify-between text-xs text-gray-400">
          <span>Эквивалент</span>
          <span>≈ {formatUSD(convertedAmount)}</span>
        </div>

        <div className="mt-3 border-t border-gray-200 pt-2">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-gray-900">Итого</span>
            <span className="text-xl font-bold text-gray-900">{formatKZT(amount)}</span>
          </div>
        </div>
      </div>

      {/* Payment Methods */}
      <div className="flex-1 overflow-y-auto">
        <p className="mb-2 text-sm font-medium text-gray-500">Способ оплаты</p>
        <PaymentAccordion savedCards={savedCards} onSubmit={onSubmit} />
      </div>

      {/* Footer */}
      <div className="mt-3 text-center">
        <p className="text-xs text-gray-400">
          Нажимая кнопку оплаты, вы соглашаетесь с{" "}
          <a href="#" className="text-gray-900 hover:underline">
            условиями сервиса
          </a>
        </p>
      </div>
    </div>
  );
}
