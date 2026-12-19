# Catalyst Center Event and Webhook Processor (`labs/catc-event-webhook-processor`)

Offline **Python 3.11+ stdlib-only** webhook processor filtering noisy Assurance chatter, deduplicating repeated flap bursts, suppressing child AP disconnect alerts below unreachable switches, and routing P1/P2 events cleanly to Teams/ServiceNow/Splunk queues.

## Usage
```bash
python3 -B process_catc_webhooks.py --input sample_input.json
python3 -B -m unittest test_event_webhook_processor.py
```
