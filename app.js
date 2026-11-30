
registerAuthRoutes(app);
registerAuthExtra(app);
registerPaymentRoutes(app);
registerHealthRoutes(app);
registerProductsRoutes(app);
registerCategoriesRoutes(app);
registerAuctionsRoutes(app);
registerOrdersRoutes(app);
registerUploadRoutes(app);
registerCouponRoutes(app);
registerSellerRoutes(app);
registerAccountRoutes(app);
registerAdminRoutes(app);
registerEngageRoutes(app);
registerRefundRoutes(app);
registerPreOrderRoutes(app);
registerSupportRoutes(app);

// API homepage
app.get('/', (req, res) => {
  res.json({
    message: 'Khamari API is running successfully!'
  });
});

// 404 handler
app.use((req, res) =>
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` })
);

app.use((error, _req, res, _next) => {
  if (error.status && error.status >= 400 && error.status <= 599) {
    return res.status(error.status).json({ error: error.message });
  }

  console.error(error);
  const diagnostic = process.env.NODE_ENV !== 'production';

  res.status(500).json({
    error: 'An unexpected server error occurred.',
    ...(diagnostic ? {
      detail: error.message || 'Unknown server error',
      stage: error.orderStage || null,
      code: error.code || null
    } : {})
  });
});

export default app;
