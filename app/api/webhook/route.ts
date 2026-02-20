import { NextRequest, NextResponse } from 'next/server';
import { SpineWebhookPayload } from '@/types/spine-iot';

export async function POST(request: NextRequest) {
  try {
    const payload: SpineWebhookPayload = await request.json();

    // Log the incoming payload for debugging as requested in MISSIONPROMPT.md
    console.log('Received Spine-IoT Webhook Payload:', JSON.stringify(payload, null, 2));

    // Here we would update the local state/cache (e.g., via TanStack Query invalidation or a database)
    // For now, we just acknowledge receipt.

    return NextResponse.json({ status: 'success', received: payload.length }, { status: 200 });
  } catch (error) {
    console.error('Error processing Spine-IoT webhook:', error);
    return NextResponse.json({ status: 'error', message: 'Invalid payload' }, { status: 400 });
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ready', message: 'Spine-IoT Webhook Receiver' }, { status: 200 });
}
