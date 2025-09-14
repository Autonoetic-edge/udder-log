import { Request, Response, NextFunction } from 'express';

// Error handling middleware
export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  console.error('Error:', err);

  // MongoDB duplicate key error
  if (err.code === 11000) {
    res.status(409).json({
      success: false,
      message: 'Resource already exists'
    });
    return;
  }

  // MongoDB validation error
  if (err.name === 'ValidationError') {
    const message = Object.values(err.errors).map((error: any) => error.message).join(', ');
    res.status(400).json({
      success: false,
      message: `Validation Error: ${message}`
    });
    return;
  }

  // MongoDB cast error
  if (err.name === 'CastError') {
    res.status(400).json({
      success: false,
      message: 'Invalid data format'
    });
    return;
  }

  // Default error
  res.status(500).json({
    success: false,
    message: 'Internal server error'
  });
};

// 404 handler
export const notFoundHandler = (req: Request, res: Response): void => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`
  });
};

// Request logger
export const requestLogger = (req: Request, res: Response, next: NextFunction): void => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
};