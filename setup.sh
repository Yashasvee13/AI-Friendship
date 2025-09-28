#!/bin/bash

# Lovable AI Friends Frontend Setup Script

echo "Setting up Lovable AI Friends Frontend..."

# Install dependencies
npm install

# Create environment file
if [ ! -f .env ]; then
    echo "Creating .env file..."
    cat > .env << EOL
# API Configuration
REACT_APP_API_URL=http://localhost:8000

# Stripe Configuration (Optional for development)
REACT_APP_STRIPE_PUBLISHABLE_KEY=pk_test_your_stripe_key_here

# App Configuration  
REACT_APP_APP_NAME=Lovable AI Friends
REACT_APP_VERSION=1.0.0
EOL
else
    echo ".env file already exists, skipping..."
fi

echo ""
echo "✅ Frontend setup complete!"
echo ""
echo "Next steps:"
echo "1. Make sure your backend is running on http://localhost:8000"
echo "2. Add your Stripe publishable key to .env (optional)"
echo "3. Run: npm start"
echo "4. Open: http://localhost:3000"
echo ""
echo "🎉 Your AI friends are waiting for you!"
