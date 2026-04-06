#!/bin/bash

echo "🚀 Deploying Contact Form Email Integration"
echo ""
echo "Step 1: Setting Resend API Key..."
supabase secrets set RESEND_API_KEY=re_gfzbPCKP_28sZWExfiKaEz2oGBmghxy18

if [ $? -eq 0 ]; then
    echo "✅ API key set successfully!"
    echo ""
    echo "Step 2: Deploying make-server function..."
    supabase functions deploy make-server --function-name make-server-929e102c

    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ DEPLOYMENT SUCCESSFUL!"
        echo ""
        echo "Step 3: Testing contact endpoint..."
        echo ""

        response=$(curl -s -X POST https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/contact \
          -H "Content-Type: application/json" \
          -d '{
            "name": "Test User",
            "email": "test@example.com",
            "pronouns": "they/them",
            "comments": "This is a test message from deployment script"
          }')

        echo "Response: $response"
        echo ""

        if echo "$response" | grep -q '"success":true'; then
            echo "✅ SUCCESS! Contact form endpoint is working!"
            echo ""
            echo "📧 Check bahujanscholars.org@gmail.com for the test email"
            echo ""
            echo "Next steps:"
            echo "1. Go to your website's contact page"
            echo "2. Fill out and submit the form"
            echo "3. Check your inbox for the email"
            echo ""
        else
            echo "⚠️  WARNING: Endpoint returned unexpected response"
            echo "Check the logs with: supabase functions logs make-server-929e102c"
            echo ""
        fi
    else
        echo "❌ Deployment failed!"
        echo "Check your Supabase CLI setup and try again."
    fi
else
    echo "❌ Failed to set API key!"
    echo "Make sure you're logged in: supabase login"
fi
