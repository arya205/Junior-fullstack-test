import { useState } from 'react';
import { Copy, Check, ShoppingCart } from 'lucide-react';
import Data from '../data.json';

interface QuoteItem {
  id: number;
  product: string;
  quantity: number;
  price: number;
}

export function QuoteCalculator() {
  const [items, setItems] = useState<QuoteItem[]>([
    { id: 1, product: '', quantity: 1, price: 0 }
  ]);
  const [copied, setCopied] = useState(false);

  const productOptions = Data.map((product: any) => ({
    name: product.name,
    price: product.price
  }));

  const addItem = () => {
    setItems([...items, { id: Date.now(), product: '', quantity: 1, price: 0 }]);
  };

  const removeItem = (id: number) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id));
    }
  };

  const updateItem = (id: number, field: keyof QuoteItem, value: string | number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        if (field === 'product') {
          const selected = productOptions.find(p => p.name === value);
          return { ...item, product: value as string, price: selected?.price || 0 };
        }
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const total = subtotal;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const copyQuote = () => {
    let quoteText = '📋 QUOTATION\n\n';
    items.forEach((item, index) => {
      if (item.product) {
        quoteText += `${index + 1}. ${item.product}\n`;
        quoteText += `   Qty: ${item.quantity} x ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}\n\n`;
      }
    });
    quoteText += `Subtotal: ${formatPrice(subtotal)}\n`;

    quoteText += `\nTOTAL: ${formatPrice(total)}`;

    navigator.clipboard.writeText(quoteText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sendQuoteWhatsApp = () => {
    let message = '📋 *QUOTATION REQUEST*\n\n';
    items.forEach((item, index) => {
      if (item.product) {
        message += `${index + 1}. ${item.product}\n`;
        message += `   Qty: ${item.quantity} x ${formatPrice(item.price)} = ${formatPrice(item.price * item.quantity)}\n\n`;
      }
    });
    message += `Subtotal: ${formatPrice(subtotal)}\n`;

    message += `\n*TOTAL: ${formatPrice(total)}*`;

    window.open(`https://wa.me/6281545941520?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-12">
        <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-4">
          <ShoppingCart className="w-8 h-8 text-blue-600" />
        </div>
        <h2 className="text-gray-900 mb-4">Quick Order</h2>
        <p className="text-gray-600">Calculate your order total and send quote via WhatsApp</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
        <div className="space-y-4 mb-6">
          {items.map((item) => (
            <div key={item.id} className="grid grid-cols-12 gap-4 items-start p-4 bg-gray-50 rounded-lg">
              <div className="col-span-12 md:col-span-5">
                <label className="block text-sm text-gray-600 mb-1">Product</label>
                <select
                  value={item.product}
                  onChange={(e) => updateItem(item.id, 'product', e.target.value)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                >
                  <option value="">Select product</option>
                  {productOptions.map((product) => (
                    <option key={product.name} value={product.name}>
                      {product.name} - {formatPrice(product.price)}
                    </option>
                  ))}
                </select>
              </div>

              <div className="col-span-6 md:col-span-3">
                <label className="block text-sm text-gray-600 mb-1">Quantity</label>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, 'quantity', parseInt(e.target.value) || 1)}
                  className="w-full px-3 py-2 bg-white border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
              </div>

              <div className="col-span-6 md:col-span-3">
                <label className="block text-sm text-gray-600 mb-1">Subtotal</label>
                <div className="px-3 py-2 bg-white border border-gray-200 rounded-lg text-gray-900">
                  {formatPrice(item.price * item.quantity)}
                </div>
              </div>

              <div className="col-span-12 md:col-span-1 flex items-end">
                <button
                  onClick={() => removeItem(item.id)}
                  disabled={items.length === 1}
                  className="w-full px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  ×
                </button>
              </div>
            </div>
          ))}
        </div>

        <button
          onClick={addItem}
          className="w-full py-2 cursor-pointer text-blue-600 border-2 border-dashed border-blue-300 rounded-lg hover:bg-blue-50 transition-colors mb-6"
        >
          + Add Item
        </button>

        <div className="space-y-3 mb-6 p-4 bg-blue-50 rounded-lg">
          <div className="flex justify-between text-gray-600">
            <span>Subtotal:</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-gray-900 pt-3 border-t border-blue-200">
            <span>Total:</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={sendQuoteWhatsApp}
            className="flex-1 flex cursor-pointer items-center justify-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
          >
            Send via WhatsApp
          </button>
          <button
            onClick={copyQuote}
            className="flex items-center justify-center gap-2 bg-white text-gray-700 px-6 py-3 rounded-lg border border-gray-200 hover:bg-gray-50 transition-colors"
          >
            {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
            {copied ? 'Copied!' : 'Copy Quote'}
          </button>
        </div>
      </div>
    </div>
  );
}
