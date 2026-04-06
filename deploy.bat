@echo off
REM 🚀 Quick Deployment Script for Bahujan Scholars Backend (Windows)
REM This script copies and deploys the complete merged function

echo 🔄 Copying COMPLETE_MERGED_FUNCTION.ts to deployment folder...
copy COMPLETE_MERGED_FUNCTION.ts supabase\functions\make-server\index.tsx

if %ERRORLEVEL% EQU 0 (
    echo ✅ File copied successfully!
    echo.
    echo 🚀 Deploying to Supabase...
    echo.
    
    supabase functions deploy make-server --function-name make-server-929e102c
    
    if %ERRORLEVEL% EQU 0 (
        echo.
        echo ✅ DEPLOYMENT SUCCESSFUL!
        echo.
        echo 🧪 Testing health endpoint...
        echo.
        
        curl -s https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health
        
        echo.
        echo.
        echo ✅ Next, test these URLs in your browser:
        echo 1. YouTube Videos: https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/youtube/videos?maxResults=5
        echo 2. Health Check: https://etavqyrrlfmhuftuhkfg.supabase.co/functions/v1/make-server-929e102c/health
        echo.
    ) else (
        echo ❌ Deployment failed!
        echo Check your Supabase CLI setup and try again.
    )
) else (
    echo ❌ Failed to copy file!
)

pause
