import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Box, Button, Card, CardContent, CardFooter, CardHeader, CardTitle, Paragraph } from 'kalki-ui';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
  errorInfo?: ErrorInfo;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by ErrorBoundary:', error, errorInfo);
    this.setState({ error, errorInfo });
  }

  render() {
    if (this.state.hasError) {
      if (this.props.fallback) return this.props.fallback;

      return (
        <Box
          display="flex"
          alignItems="center"
          justifyContent="center"
          className="min-h-screen bg-background p-4"
        >
          <Card className="w-full max-w-md border-border/80 shadow-sm">
            <CardHeader>
              <CardTitle>Something went wrong</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground">
              <Paragraph size="sm">
                Please try refreshing the page. If the problem persists, contact support.
              </Paragraph>
              {this.state.error && (
                <details>
                  <summary className="cursor-pointer font-medium text-foreground">Error details</summary>
                  <pre className="mt-2 overflow-auto rounded-md bg-muted p-3 font-mono text-xs text-foreground">
                    {this.state.error.message}
                  </pre>
                </details>
              )}
            </CardContent>
            <CardFooter className="gap-2">
              <Button size="sm" onClick={() => window.location.reload()}>
                Refresh page
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => this.setState({ hasError: false, error: undefined, errorInfo: undefined })}
              >
                Try again
              </Button>
            </CardFooter>
          </Card>
        </Box>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
