#!/bin/bash

# 🚀 Quick Deployment Script for Bahujan Scholars Backend
# This script copies and deploys the complete merged function

echo "🔄 Copying COMPLETE_MERGED_FUNCTION.ts to deployment folder..."
cp COMPLETE_MERGED_FUNCTION.ts supabase/functions/make-server/index.tsx

if [ $? -eq 0 ]; then
    echo "✅ File copied successfully!"
    echo ""
    echo "🚀 Deploying to Supabase..."
    echo ""
    
    supabase functions deploy make-server --function-name make-server-929e102c
    
    if [ $? -eq 0 ]; then
        echo ""
        echo "✅ DEPLOYMENT SUCCESSFUL!"
        echo ""
        echo "🧪 Testing health endpoint..."
        echo ""
        
        response=$(curl -s https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health)
        echo "$response"
        
        if echo "$response" | grep -q '"status":"ok"'; then
            echo ""
            echo "🎉 SUCCESS! Health endpoint is working!"
            echo ""
            echo "✅ Next, test these URLs in your browser:"
            echo "1. YouTube Videos: https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/youtube/videos?maxResults=5"
            echo "2. Health Check: https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health"
            echo ""
        else
            echo ""
            echo "⚠️  WARNING: Health endpoint returned unexpected response"
            echo "Check the deployment logs with: supabase functions logs make-server-929e102c"
        fi
    else
        echo "❌ Deployment failed!"
        echo "Check your Supabase CLI setup and try again."
    fi
else
    echo "❌ Failed to copy file!"
fi
