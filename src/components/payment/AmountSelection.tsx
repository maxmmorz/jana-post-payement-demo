import { useState } from "react";
import { ArrowRight, RefreshCw } from "lucide-react";

interface AmountSelectionProps {
  onContinue: (amount: number, convertedAmount: number) => void;
}

const PRESET_AMOUNTS = [1000, 2500, 5000, 10000];
const EXCHANGE_RATE = 0.0021; // KZT to USD

export function AmountSelection({ onContinue }: AmountSelectionProps) {
  const [amount, setAmount] = useState<number>(5000);
  const [customAmount, setCustomAmount] = useState("");
  const [isCustom, setIsCustom] = useState(false);

  const currentAmount = isCustom ? Number(customAmount) || 0 : amount;
  const convertedAmount = currentAmount * EXCHANGE_RATE;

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

  const handlePresetClick = (preset: number) => {
    setAmount(preset);
    setIsCustom(false);
    setCustomAmount("");
  };

  const handleCustomInput = (value: string) => {
    const digits = value.replace(/\D/g, "");
    setCustomAmount(digits);
    setIsCustom(true);
  };

  const handleContinue = () => {
    if (currentAmount > 0) {
      onContinue(currentAmount, convertedAmount);
    }
  };

  return (
    <div
      className="flex h-full flex-col bg-gray-50 px-3 py-6"
      style={{ fontFamily: "var(--font-manrope)" }}
    >
      {/* Header */}
      <div className="mb-6 pt-6 text-center">
        <h1 className="text-xl font-semibold text-gray-900">Пополнение</h1>
        <p className="mt-1 text-sm text-gray-500">Выберите сумму пополнения</p>
      </div>

      {/* Amount Display */}
      <div className="mb-6 rounded-2xl bg-white p-4 shadow-sm">
        <div className="text-center">
          <span className="text-3xl font-bold text-gray-900">{formatKZT(currentAmount)}</span>
        </div>

        {/* Conversion Display */}
        <div className="mt-3 flex items-center justify-center gap-2 text-sm text-gray-500">
          <RefreshCw className="h-4 w-4" />
          <span>≈ {formatUSD(convertedAmount)}</span>
        </div>

        {/* Exchange Rate Info */}
        <p className="mt-2 text-center text-xs text-gray-400">
          Курс: 1 USD = {(1 / EXCHANGE_RATE).toFixed(0)} ₸
        </p>
      </div>

      {/* Preset Amounts */}
      <div className="mb-4">
        <p className="mb-2 text-sm font-medium text-gray-500">Быстрый выбор</p>
        <div className="grid grid-cols-2 gap-2">
          {PRESET_AMOUNTS.map((preset) => (
            <button
              key={preset}
              onClick={() => handlePresetClick(preset)}
              className={`rounded-xl border-2 px-4 py-3 text-center font-medium transition-all ${
                !isCustom && amount === preset
                  ? "border-green-600 bg-green-50 text-green-700"
                  : "border-gray-200 bg-white text-gray-700 hover:border-gray-300"
              }`}
            >
              {formatKZT(preset)}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Amount Input */}
      <div className="mb-6">
        <p className="mb-2 text-sm font-medium text-gray-500">Или введите свою сумму</p>
        <div
          className={`flex items-center rounded-xl border-2 bg-white px-3 py-3.5 transition-all ${
            isCustom && customAmount
              ? "border-green-600 ring-2 ring-green-600/10"
              : "border-gray-200"
          }`}
        >
          <input
            type="text"
            inputMode="numeric"
            placeholder="Введите сумму"
            value={customAmount ? Number(customAmount).toLocaleString("ru-RU") : ""}
            onChange={(e) => handleCustomInput(e.target.value)}
            className="flex-1 bg-transparent text-gray-900 placeholder:text-gray-300 focus:outline-none"
          />
          <span className="ml-2 text-sm font-medium text-gray-400">₸</span>
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Continue Button */}
      <button
        onClick={handleContinue}
        disabled={currentAmount <= 0}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-white transition-all hover:bg-green-700 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
      >
        Продолжить
        <ArrowRight className="h-5 w-5" />
      </button>

      {/* Footer */}
      <div className="mt-3 text-center">
        <p className="text-xs text-gray-400">Минимальная сумма пополнения: {formatKZT(500)}</p>
      </div>
    </div>
  );
}
