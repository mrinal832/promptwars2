# Deployment script for Google Cloud Run (PowerShell)
$PROJECT_ID="guddu-490519"
$SERVICE_NAME="election-assistant"
$REGION="us-central1"

gcloud run deploy $SERVICE_NAME `
  --source . `
  --project $PROJECT_ID `
  --region $REGION `
  --allow-unauthenticated `
  --set-env-vars="GEMINI_API_KEY=AIzaSyAmShYF7HZt3SAdmYVGC204iDSNBchtp7M,NEXT_PUBLIC_FIREBASE_API_KEY=your_key,NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_domain,NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_id,NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_bucket,NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_id,NEXT_PUBLIC_FIREBASE_APP_ID=your_id,NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_maps_key"
