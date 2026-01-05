import React, { useState } from 'react';
import { TrendingUp, AlertCircle, Settings, Activity } from 'lucide-react';

export default function TradingBotUI() {
  const [orderType, setOrderType] = useState('market');
  const [symbol, setSymbol] = useState('BTCUSDT');
  const [side, setSide] = useState('BUY');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');
  const [stopPrice, setStopPrice] = useState('');
  const [limitPrice, setLimitPrice] = useState('');
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState([]);
  const [connected, setConnected] = useState(false);

  const addLog = (message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { message, type, timestamp }].slice(-10));
  };

  const handleSubmit = async () => {
    if (!quantity) {
      addLog('✗ Please enter quantity', 'error');
      return;
    }

    setLoading(true);

    const orderData = {
      order_type: orderType,
      symbol: symbol.toUpperCase(),
      side,
      quantity: parseFloat(quantity),
      ...(orderType === 'limit' && { price: parseFloat(price) }),
      ...(orderType === 'stop_limit' && {
        stop_price: parseFloat(stopPrice),
        limit_price: parseFloat(limitPrice)
      })
    };

    try {
      // This would call your Flask/FastAPI backend
      const response = await fetch('http://localhost:5000/api/place_order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(orderData)
      });

      const result = await response.json();
      
      if (result.success) {
        addLog(`✓ Order placed: ${side} ${quantity} ${symbol}`, 'success');
      } else {
        addLog(`✗ Error: ${result.error}`, 'error');
      }
    } catch (error) {
      addLog(`✗ Connection error: ${error.message}`, 'error');
    }

    setLoading(false);
  };

  const testConnection = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/test_connection');
      const result = await response.json();
      
      if (result.success) {
        setConnected(true);
        addLog(`✓ Connected - Balance: ${result.balance} USDT`, 'success');
      } else {
        setConnected(false);
        addLog('✗ Connection failed', 'error');
      }
    } catch (error) {
      setConnected(false);
      addLog('✗ Backend not running', 'error');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="bg-gray-800 rounded-lg p-6 mb-6 border border-gray-700">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-green-400" />
              <div>
                <h1 className="text-2xl font-bold">Binance Futures Trading Bot</h1>
                <p className="text-gray-400 text-sm">Testnet Environment</p>
              </div>
            </div>
            <button
              onClick={testConnection}
              disabled={loading}
              className={`px-4 py-2 rounded-lg font-semibold flex items-center gap-2 ${
                connected
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              } disabled:opacity-50 transition-colors`}
            >
              <Activity className="w-4 h-4" />
              {connected ? 'Connected' : 'Test Connection'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Order Form */}
          <div className="lg:col-span-2 bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Place Order
            </h2>

            <div className="space-y-4">
              {/* Order Type */}
              <div>
                <label className="block text-sm font-medium mb-2">Order Type</label>
                <div className="grid grid-cols-3 gap-2">
                  {['market', 'limit', 'stop_limit'].map((type) => (
                    <button
                      key={type}
                      onClick={() => setOrderType(type)}
                      className={`px-4 py-2 rounded-lg font-semibold capitalize transition-colors ${
                        orderType === type
                          ? 'bg-blue-600 text-white'
                          : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                      }`}
                    >
                      {type.replace('_', ' ')}
                    </button>
                  ))}
                </div>
              </div>

              {/* Symbol */}
              <div>
                <label className="block text-sm font-medium mb-2">Symbol</label>
                <input
                  type="text"
                  value={symbol}
                  onChange={(e) => setSymbol(e.target.value)}
                  placeholder="BTCUSDT"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Side */}
              <div>
                <label className="block text-sm font-medium mb-2">Side</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setSide('BUY')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      side === 'BUY'
                        ? 'bg-green-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    BUY
                  </button>
                  <button
                    onClick={() => setSide('SELL')}
                    className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                      side === 'SELL'
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                    }`}
                  >
                    SELL
                  </button>
                </div>
              </div>

              {/* Quantity */}
              <div>
                <label className="block text-sm font-medium mb-2">Quantity</label>
                <input
                  type="number"
                  step="0.001"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  placeholder="0.001"
                  className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              {/* Limit Price */}
              {orderType === 'limit' && (
                <div>
                  <label className="block text-sm font-medium mb-2">Limit Price</label>
                  <input
                    type="number"
                    step="0.01"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder="50000"
                    className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              )}

              {/* Stop-Limit Prices */}
              {orderType === 'stop_limit' && (
                <>
                  <div>
                    <label className="block text-sm font-medium mb-2">Stop Price</label>
                    <input
                      type="number"
                      step="0.01"
                      value={stopPrice}
                      onChange={(e) => setStopPrice(e.target.value)}
                      placeholder="49000"
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Limit Price</label>
                    <input
                      type="number"
                      step="0.01"
                      value={limitPrice}
                      onChange={(e) => setLimitPrice(e.target.value)}
                      placeholder="48500"
                      className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </>
              )}

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                disabled={loading || !connected}
                className={`w-full py-3 rounded-lg font-bold text-lg transition-colors ${
                  side === 'BUY'
                    ? 'bg-green-600 hover:bg-green-700'
                    : 'bg-red-600 hover:bg-red-700'
                } disabled:opacity-50 disabled:cursor-not-allowed`}
              >
                {loading ? 'Processing...' : `${side} ${symbol}`}
              </button>
            </div>
          </div>

          {/* Activity Log */}
          <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
              <AlertCircle className="w-5 h-5" />
              Activity Log
            </h2>
            
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {logs.length === 0 ? (
                <p className="text-gray-400 text-sm">No activity yet...</p>
              ) : (
                logs.map((log, idx) => (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg text-sm ${
                      log.type === 'success'
                        ? 'bg-green-900/30 border border-green-700'
                        : log.type === 'error'
                        ? 'bg-red-900/30 border border-red-700'
                        : 'bg-gray-700 border border-gray-600'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-1">
                      <span className="text-xs text-gray-400">{log.timestamp}</span>
                    </div>
                    <p className="text-white">{log.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}