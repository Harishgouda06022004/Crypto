Python Developer Assignment – Automated Futures Trading System

A command-line based trading bot built for Binance Futures Testnet, capable of placing multiple order types with strong validation, structured logging, and robust exception handling.

✅ Implementation Overview
Core Functionality

✔ Market order execution (Buy / Sell)
✔ Limit order placement with user-defined price
✔ Interactive CLI with validations
✔ Detailed logging of every API interaction
✔ Clear order response and status display
✔ Connected to Binance Futures Testnet environment

Additional Enhancements

⭐ Stop-Limit order support
⭐ Menu-driven terminal interface
⭐ View currently open futures orders
⭐ Check futures account balance
⭐ Clean and modular Python design

⚙️ Getting Started
# Install required packages
pip install -r requirements.txt

# Launch the trading bot
python trading_bot.py

# Provide Binance Futures Testnet API credentials

🔑 Features Explained

Market Orders
Execute trades instantly at the current market price.

Limit Orders
Place orders that execute only at a specified price or better.

Stop-Limit Orders
Advanced order type useful for risk management and controlled entries.

Input Validation
Ensures correct symbols, quantities, and prices before placing orders.

Exception Handling
Handles API failures, incorrect inputs, and network issues gracefully.

Logging System
All actions and errors are saved to timestamped log files for tracking and debugging.

User-Friendly CLI
Simple numbered menu with clear instructions and formatted output.

🛠️ Tech Stack
Programming Language : Python 3.7+
SDK / Library        : python-binance (v1.0.19)
Exchange API         : Binance Futures REST API
Environment          : Binance Futures Testnet
Design Approach      : Modular & Object-Oriented

🧪 Sample Execution Flow
BINANCE FUTURES TESTNET TRADING BOT

1) Place Market Order
2) Place Limit Order
3) Place Stop-Limit Order
4) Show Open Orders
5) View Account Balance
6) Exit

Choose an option: 1
Trading Pair: BTCUSDT
Order Side: BUY
Quantity: 0.001

✔ Order Placed Successfully
   Order ID : 987654321
   Symbol   : BTCUSDT
   Side     : BUY
   Type     : MARKET
   Status   : FILLED

📌 Notes

Designed strictly for Binance Futures Testnet (no real funds involved)

Easily extendable for features like leverage control, trailing stop, or strategy automation

Written with readability and maintainability in mind