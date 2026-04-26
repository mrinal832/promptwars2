# Deployment script for Google Cloud Run
# Replace the placeholder values with your actual API keys

PROJECT_ID="guddu-490519"
SERVICE_NAME="election-assistant"
REGION="us-central1"

# Load variables from .env.local if you want to automate this, 
# but for security, it's better to pass them explicitly or use Secret Manager.

gcloud run deploy $SERVICE_NAME \
  --source . \
  --project $PROJECT_ID \
  --region $REGION \
  --allow-unauthenticated \
  --set-env-vars="GEMINI_API_KEY=AIzaSyAmShYF7HZt3SAdmYVGC204iDSNBchtp7M" \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_API_KEY=your_key" \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain" \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_id" \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket" \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id" \
  --set-env-vars="NEXT_PUBLIC_FIREBASE_APP_ID=your_id" \
  --set-env-vars="NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_key"
