# Vercel Speed Insights Integration

This directory contains the Vercel Speed Insights integration for the ActivityPulse application.

## Files

- `init.js` - Initialization script that loads and configures Vercel Speed Insights
- `speed-insights.js` - The core Speed Insights library from `@vercel/speed-insights@2.0.0`

## How It Works

1. The `init.js` script is loaded in the `<head>` section of `index.html`
2. It automatically initializes Speed Insights on page load
3. Route changes in the AngularJS app are tracked via the `$routeChangeSuccess` event
4. Performance metrics (Web Vitals) are automatically collected and sent to Vercel

## Environment Detection

- **Development**: Uses debug script from `https://va.vercel-scripts.com/v1/speed-insights/script.debug.js`
- **Production**: Uses Vercel's optimized script from `/_vercel/speed-insights/script.js`

## Integration Points

1. **index.html**: Includes the Speed Insights initialization script
2. **app.config.js**: Contains the `.run()` block that tracks route changes

## Manual Tracking

You can manually track events using the global `window.si` function:

```javascript
window.si('pageview', { path: '/custom-path' });
```

## Configuration

The script automatically detects localhost/127.0.0.1 as development environment. In production (when deployed to Vercel), it will use the production tracking script.

## More Information

See the official documentation: https://vercel.com/docs/speed-insights
