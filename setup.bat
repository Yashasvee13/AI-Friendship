@echo off

echo Setting up Lovable AI Friends Frontend...

REM Install dependencies
npm install

REM Create environment file
if not exist .env (
    echo Creating .env file...
    echo # API Configuration > .env
    echo REACT_APP_API_URL=http://localhost:8000 >> .env
    echo. >> .env
    echo # Stripe Configuration (Optional for development) >> .env
    echo REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here >> .env
    echo. >> .env
    echo # App Configuration >> .env
    echo REACT_APP_APP_NAME=Lovable AI Friends >> .env
    echo REACT_APP_VERSION=1.0.0 >> .env
) else (
    echo .env file already exists, skipping...
)

echo.
echo ✅ Frontend setup complete!
echo.
echo Next steps:
echo 1. Make sure your backend is running on http://localhost:8000
echo 2. Add your Stripe publishable key to .env (optional)
echo 3. Run: npm start
echo 4. Open: http://localhost:3000
echo.
echo 🎉 Your AI friends are waiting for you!

pause
