from flask import Flask, request, jsonify
from flask_cors import CORS
from trading_bot import TradingBot
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)  # Enable CORS for React frontend

# Initialize bot
API_KEY = os.getenv('BINANCE_API_KEY', 'TSnFKBzElWEqE923PO7lzM0SzUnMYmDw6liFlHHtIXfISSBp3dIneW8W8Tn51ROH')
API_SECRET = os.getenv('BINANCE_API_SECRET', 'cKbBUvB7cV7zyFGuHlRND63lN5kuDMqjNJh9AXhyDcH1AW8CFGQE9yeSGY2FlY7I')

bot = None

@app.route('/api/test_connection', methods=['GET'])
def test_connection():
    try:
        global bot
        if bot is None:
            bot = TradingBot(API_KEY, API_SECRET, testnet=True)
        
        account = bot.client.futures_account()
        balance = account.get('totalWalletBalance', 'N/A')
        
        return jsonify({
            'success': True,
            'balance': balance,
            'message': 'Connection successful'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/place_order', methods=['POST'])
def place_order():
    try:
        global bot
        if bot is None:
            bot = TradingBot(API_KEY, API_SECRET, testnet=True)
        
        data = request.json
        order_type = data.get('order_type')
        symbol = data.get('symbol')
        side = data.get('side')
        quantity = data.get('quantity')
        
        if order_type == 'market':
            result = bot.market_order(symbol, side, quantity)
        elif order_type == 'limit':
            price = data.get('price')
            result = bot.limit_order(symbol, side, quantity, price)
        elif order_type == 'stop_limit':
            stop_price = data.get('stop_price')
            limit_price = data.get('limit_price')
            result = bot.stop_limit_order(symbol, side, quantity, stop_price, limit_price)
        else:
            return jsonify({
                'success': False,
                'error': 'Invalid order type'
            }), 400
        
        if result:
            return jsonify({
                'success': True,
                'order': result
            })
        else:
            return jsonify({
                'success': False,
                'error': 'Order failed'
            }), 400
            
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/get_orders', methods=['GET'])
def get_orders():
    try:
        global bot
        if bot is None:
            bot = TradingBot(API_KEY, API_SECRET, testnet=True)
        
        symbol = request.args.get('symbol')
        orders = bot.get_orders(symbol)
        
        return jsonify({
            'success': True,
            'orders': orders
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

@app.route('/api/cancel_order', methods=['POST'])
def cancel_order():
    try:
        global bot
        if bot is None:
            bot = TradingBot(API_KEY, API_SECRET, testnet=True)
        
        data = request.json
        symbol = data.get('symbol')
        order_id = data.get('order_id')
        
        result = bot.cancel(symbol, order_id)
        
        return jsonify({
            'success': result,
            'message': 'Order cancelled' if result else 'Failed to cancel order'
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 500

if __name__ == '__main__':
    print("Starting Flask API server...")
    print("API will be available at http://localhost:5000")
    app.run(debug=True, host='0.0.0.0', port=5000)